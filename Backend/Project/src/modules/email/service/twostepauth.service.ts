import { CookieUtils } from '../../../common/utils/cookie.js';
import { ConflictException, GoneException, Injectable, NotFoundException } from "@nestjs/common";
import { Users } from "../../users/entities/user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import crypto from "node:crypto";
import bcrypt from "bcrypt";
import { CODE_LIMIT_MS } from "../../../common/const/consts.js";
import nodemailer from "nodemailer";
import { codeEntityTwoStepAuth } from "../entities/codes.entity.js";
import { User } from "../../../common/interfaces/interfaces.js";
import { CodeDto, EmailCodeDto, EmailDto } from "../dto/create-email.dto.js";
import { formatRemainingTime } from '../../../common/utils/timeutils.js';

@Injectable()
export class TwoStepAuthService {
  constructor(
    @InjectRepository(Users) private usersRepository: Repository<Users>,
    @InjectRepository(codeEntityTwoStepAuth) private twoStepCodeRepository: Repository<codeEntityTwoStepAuth>,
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

  async sendCode(body: EmailDto){
    const user:User[]= await this.usersRepository.query('SELECT * FROM "Users" WHERE email = $1',[body.email])
    if(user[0]){
      const email = user[0].email
      const session = await this.twoStepCodeRepository.query('SELECT * FROM "code_twostepauth" WHERE "userId" = $1 AND email = $2',[user[0].id, email])
      const code = crypto.randomInt(0, 999999).toString().padStart(6, '0')
      const hash = await bcrypt.hash(code, 10)
      const expiresAt = new Date(Date.now() + CODE_LIMIT_MS)
      
      if(session[0]){
          if(session[0].expiresAt.getTime() <= new Date().getTime()){
          await this.twoStepCodeRepository.query('DELETE FROM "code_twostepauth" WHERE "userId" = $1',[user[0].id])
          await this.transporter.sendMail({
              from: process.env.SMTP_USER,
              to: email,
              text: `Код для ${user[0].tostepauth ? 'выключения' : 'вкючения'} двухэтапная аутентификации от ${email} : ${code}`,
              subject: "Регистрация в Canvas"
          })
          await this.twoStepCodeRepository.query('INSERT INTO "code_twostepauth" (code, "userId", "expiresAt", email) VALUES($1, $2, $3, $4)',[hash, user[0].id, expiresAt, user[0].email])
          }
          else throw new ConflictException(`Повторите через ${formatRemainingTime(session[0].expiresAt)}`)
      }else{
        await this.transporter.sendMail({
        from: process.env.SMTP_USER,
        to: email,
        text: `Код для подтверждения ${email} : ${code}`,
        subject: "Регистрация в Canvas"
        })
        await this.twoStepCodeRepository.query('INSERT INTO "code_twostepauth" (code, "userId", "expiresAt", email) VALUES($1, $2, $3, $4)', [hash, user[0].id, expiresAt, user[0].email])
      }
    }else throw new NotFoundException('пользоватьль не найден')
  }

  async checkCode(body: EmailCodeDto){
    const code:(codeEntityTwoStepAuth & {userId: number})[] = await this.twoStepCodeRepository.query('SELECT * from "code_twostepauth" WHERE "email" = $1',[body.email])
    if(code){
      if(code[0].expiresAt.getTime() >= new Date().getTime()){
        if(await bcrypt.compare(body.code, code[0].code)){
            if(code[0].email === body.email) return code[0].userId
            else throw new ConflictException('данные не совпадают')
        }else throw new ConflictException('неверный код')
      }else throw new GoneException('код просрочен')
    }else throw new NotFoundException('код не найден')
  }

}