import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmailEntetyForReg } from '../entities/codes.entity.js';
import { CheckCodeDtoForReg, SendEmailDto, SendMessageDto } from '../dto/create-email.dto.js';
import crypto from "node:crypto";
import bcrypt from 'bcrypt';
import { Users } from '../../users/entities/user.entity.js';
import nodemailer from 'nodemailer';
import { CODE_LIMIT_MS } from '../../../common/const/consts.js';

interface EmailMessage {
  email: string;
  message: string;
  subject: string;
}

@Injectable()
export class RegEmailService {
  constructor(
    @InjectRepository(EmailEntetyForReg) private EmailRepositoryForReg: Repository<EmailEntetyForReg>,
    @InjectRepository(Users) private UsersRepository: Repository<Users>,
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

  private formatRemainingTime(ms: number) {
    const totalSeconds = Math.ceil(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = String(totalSeconds % 60).padStart(2, '0')
    return `${minutes}:${seconds}`
  }

  async SendEmailForReg({ email }: SendEmailDto) {
    const [user] = await this.UsersRepository.query(
      'SELECT id FROM "Users" WHERE email = $1', [email]
    )
    if (user) throw new ConflictException('этот email уже используется')

    const [session] = await this.EmailRepositoryForReg.query<Pick<EmailEntetyForReg, 'expiresAt'>[]>(
      'SELECT "expiresAt" FROM "EmailEntetyForReg" WHERE email = $1', [email]
    )
    if (session) {
      const remainingMs = session.expiresAt.getTime() - Date.now()
      if (remainingMs > 0) {
        throw new ConflictException(`Повторите через ${this.formatRemainingTime(remainingMs)}`)
      }
      await this.EmailRepositoryForReg.query(
        'DELETE FROM "EmailEntetyForReg" WHERE email = $1', [email]
      )
    }

    const code = crypto.randomInt(0, 1_000_000).toString().padStart(6, '0')
    const hash = await bcrypt.hash(code, 10)
    const expiresAt = new Date(Date.now() + CODE_LIMIT_MS)

    await this.SendEmail({
      email: email,
      message: `Код для подтверждения ${email} : ${code}`,
      subject: 'Регистрация в Canvas',
    })
    await this.EmailRepositoryForReg.query(
      'INSERT INTO "EmailEntetyForReg" (code, email, "expiresAt") VALUES($1, $2, $3)',
      [hash, email, expiresAt]
    )
  }

  async CheckCodeForReg(body: CheckCodeDtoForReg){
    const user = await this.UsersRepository.query('SELECT id FROM "Users" WHERE email = $1',[body.email])
    if(user[0]){
      throw new ConflictException('пользователь с таким email уже существует')
    }else{
      const code = await this.EmailRepositoryForReg.query('SELECT * FROM "EmailEntetyForReg" WHERE email = $1',[body.email])
      if(code[0]){
        if(code[0].expiresAt.getTime() >= Date.now()){
          if(await bcrypt.compare(body.code, code[0].code)){
            return
          }else{
            throw new ConflictException('не верный код')
          }
        }else{
          throw new NotFoundException('код просрочен')
        }
      }else{
        throw new NotFoundException('код не найден')
      }
    }
  }
  async SendEmail(body: EmailMessage){
    await this.transporter.sendMail({
      from: process.env.SMTP_USER,
      to: body.email,
      text: body.message,
      subject: body.subject,
    })
  }

  
}
