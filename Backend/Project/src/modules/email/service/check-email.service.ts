import { ConflictException, GoneException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { codeEntityCheckEmail } from '../entities/codes.entity.js';
import { CheckCodeDtoForReg, CodeDto } from '../dto/create-email.dto.js';
import crypto from "node:crypto";
import bcrypt from 'bcrypt';
import { Users } from '../../users/entities/user.entity.js';
import nodemailer from 'nodemailer';
import { CODE_LIMIT_MS } from '../../../common/const/consts.js';
import { formatRemainingTime } from '../../../common/utils/timeutils.js';
import { EmailDto } from '../../users/dto/finduserbyemail.js';
import { GetUser } from '../../../common/utils/getuser.js';
import { CookieUtils } from '../../../common/utils/cookie.js';

interface EmailMessage {
  email: string;
  message: string;
  subject: string;
}

@Injectable()
export class CheckEmailService {
  constructor(
    @InjectRepository(codeEntityCheckEmail) private checkEmailCodeRepository: Repository<codeEntityCheckEmail>,
    private readonly UserUtils: GetUser,
    private readonly CookieUtils: CookieUtils
  ) {}

  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  async SendCode(email: string, authtoken: string) {
    const userId = await this.CookieUtils.requireUserId(authtoken)
    if(!userId) throw new NotFoundException('пользоватьель не найден')
    const user = await this.UserUtils.getRawAllById(userId)
    if (!user) throw new NotFoundException('пользователь не найден')
    
    const [session] = await this.checkEmailCodeRepository.query<Pick<codeEntityCheckEmail, 'expiresAt' | 'email'>[]>(
    'SELECT "expiresAt" FROM "code_check_email" WHERE "userId" = $1 AND email = $2', [userId, email]
    )

    if (session) {
    const remainingMs = session.expiresAt.getTime() - Date.now()
      if (remainingMs > 0) throw new ConflictException(`Повторите через ${formatRemainingTime(remainingMs)}`)
      await this.checkEmailCodeRepository.query('DELETE FROM "code_check_email" WHERE "userId" = $1', [userId])
    }

    const code = crypto.randomInt(0, 1_000_000).toString().padStart(6, '0')
    const hash = await bcrypt.hash(code, 10)
    const expiresAt = new Date(Date.now() + CODE_LIMIT_MS)

    await this.SendEmail({
      email: email,
      message: `Код для подтверждения ${email} : ${code}`,
      subject: 'Проверка почты для Canvas',
    })
    await this.checkEmailCodeRepository.query(
      'INSERT INTO "code_check_email" (code, email, "expiresAt", "userId") VALUES($1, $2, $3, $4)',
      [hash, email, expiresAt, userId]
    )
  }

  async CheckCode(body: CodeDto, authtoken: string){
    const userId = await this.CookieUtils.requireUserId(authtoken)
    if(!userId) throw new NotFoundException('пользовалель не найден')
    const [session] = await this.checkEmailCodeRepository.query<codeEntityCheckEmail[]>(
        'SELECT * FROM "code_check_email" WHERE "userId" = $1 ORDER BY id DESC LIMIT 1',[userId]
    )
    if(!session) throw new NotFoundException('код не найден')
    if(session.expiresAt.getTime() <= Date.now()) throw new GoneException('Срок действия кода истёк')
      if(!(await bcrypt.compare(body.code, session.code))) throw new ConflictException('не верный код')
    await this.checkEmailCodeRepository.query(
      'DELETE FROM "code_check_email" WHERE "userId" = $1',[userId]
    )
    return session.email
  }
  
  private async SendEmail(body: EmailMessage){
    await this.transporter.sendMail({
      from: process.env.SMTP_USER,
      to: body.email,
      text: body.message,
      subject: body.subject,
    })
  }

  
}
