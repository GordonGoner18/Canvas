import { CookieUtils } from '../../../common/utils/cookie.js';
import { ConflictException, GoneException, Injectable, NotFoundException } from "@nestjs/common";
import { Users } from "../../users/entities/user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import crypto from "node:crypto";
import bcrypt from "bcrypt";
import { CODE_LIMIT_MS } from "../../../common/const/consts.js";
import nodemailer from "nodemailer";
import { codeEntitySwithTwoStepAuth } from "../entities/codes.entity.js";
import { User } from "../../../common/interfaces/interfaces.js";
import { CodeDto } from "../dto/create-email.dto.js";

@Injectable()
export class EmailEditeService {
  constructor(
    @InjectRepository(Users) private usersRepository: Repository<Users>,
    @InjectRepository(codeEntitySwithTwoStepAuth) private twoStepCodeRepository: Repository<codeEntitySwithTwoStepAuth>,
    private readonly cookieUtils: CookieUtils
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

  private formatRemainingTime(ms: number){
    const diffrens = new Date(ms).getTime() - new Date().getTime()
    const minute = Math.trunc((diffrens / 1000) / 60)
    const seconds = String(Math.ceil((diffrens / 1000) % 60)).padStart(2, '0')
    return `${minute}:${seconds}`
  }


  async sendCode(token: string){
    const userId = await this.cookieUtils.requireUserId(token)
    const user:User[] = await this.usersRepository.query('SELECT * FROM "Users" WHERE id = $1',[userId])
    if(user[0]){
      const email = user[0].email
      const session = await this.twoStepCodeRepository.query('SELECT * FROM "code_switch_twostepauth" WHERE "userId" = $1',[userId])
      const code = crypto.randomInt(0, 999999).toString().padStart(6, '0')
      const hash = await bcrypt.hash(code, 10)
      
      if(session[0]){
          if(session[0].expiresAt.getTime() <= new Date().getTime()){
          const expiresAt = new Date(Date.now() + CODE_LIMIT_MS)
          await this.twoStepCodeRepository.query('DELETE FROM "code_switch_twostepauth" WHERE "userId" = $1',[userId])
          await this.transporter.sendMail({
              from: process.env.SMTP_USER,
              to: email,
              text: `Код для ${user[0].tostepauth ? 'выключения' : 'вкючения'} двухэтапная аутентификации от ${email} : ${code}`,
              subject: "Регистрация в Canvas"
          })
          await this.twoStepCodeRepository.query('INSERT INTO "code_switch_twostepauth" (code, "userId", "expiresAt") VALUES($1, $2, $3)',[hash, userId, expiresAt])
          }
          else throw new ConflictException(`Повторите через ${this.formatRemainingTime(session[0].expiresAt)}`)
      }else{
        await this.transporter.sendMail({
        from: process.env.SMTP_USER,
        to: email,
        text: `Код для подтверждения ${email} : ${code}`,
        subject: "Регистрация в Canvas"
        })
        await this.twoStepCodeRepository.query('INSERT INTO "code_switch_twostepauth" (code, "userId", "expiresAt") VALUES($1, $2, $3)', [hash, userId, new Date(Date.now() + CODE_LIMIT_MS)])
      }
    }else throw new NotFoundException('пользоватьль не найден')
  }

  async checkCode(body: CodeDto, token: string){
    const userId = await this.cookieUtils.requireUserId(token)
    const code:codeEntitySwithTwoStepAuth[] = await this.twoStepCodeRepository.query('SELECT * from "code_switch_twostepauth" WHERE "userId" = $1 AND auth_token = $2',[userId,token])
    if(code){
      if(code[0].expiresAt.getTime() <= new Date().getTime()){
        if(await bcrypt.compare(body.code, code[0].code)) return
        else throw new ConflictException('неверный код')
      }else throw new GoneException('код просрочен')
    }else throw new NotFoundException('код не найден')
  }

}
