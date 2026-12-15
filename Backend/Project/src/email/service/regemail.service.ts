import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EditeCodeEntity, EmailEntetyForReg } from '../entities/email.entity.js';
import { CheckCodeDto, CheckCodeDtoForReg, CheckcodeForEditeDto, SendEmailDto, SendMessageDto } from '../dto/create-email.dto.js';
import crypto from "node:crypto";
import bcrypt from 'bcrypt';
import { Users } from '../../users/entities/user.entity.js';
import nodemailer from 'nodemailer';
import { CODE_LIMIT_MS, SESSION_LIMIT_MS } from '../../const/consts.js';
import { EditeSessionEntety } from '../entities/editesession.entity.js';
import { SessionEntity } from '../../users/entities/cookie.entity.js';

@Injectable()
export class RegEmailService {
  constructor(
    @InjectRepository(EmailEntetyForReg) private EmailRepositoryForReg: Repository<EmailEntetyForReg>,
    @InjectRepository(Users) private UsersRepository: Repository<Users>,
    @InjectRepository(EditeSessionEntety) private EditeSessionRepository: Repository<EditeSessionEntety>,
    @InjectRepository(SessionEntity) private SessionRepository: Repository<SessionEntity>,
    @InjectRepository(EditeCodeEntity) private EditeCodeRepository: Repository<EditeCodeEntity>,
  ) {}

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  //for reg

  async SendEmailForReg(body: SendEmailDto){
    const user = await this.UsersRepository.query('SELECT * FROM "Users" WHERE email = $1',[body.email])
    if(!user[0]){
      const session = await this.EmailRepositoryForReg.query('SELECT * FROM "EmailEntetyForReg" WHERE email = $1',[body.email])
      if(session[0]){
        if(session[0].expiresAt.getTime() <= new Date().getTime()){
          await this.EmailRepositoryForReg.query('DELETE FROM "EmailEntetyForReg" WHERE email = $1',[body.email])
          const code = crypto.randomInt(0, 999999).toString().padStart(6, '0')
          await this.transporter.sendMail({
            from: process.env.SMTP_USER,
            to: body.email,
            text: `Код для подтверждения ${body.email} : ${code}`,
            subject: "Регистрация в Canvas"
          })
          await this.EmailRepositoryForReg.query('INSERT INTO "EmailEntetyForReg" (code, email, "expiresAt") VALUES($1, $2, $3)', [ await bcrypt.hash(code, 10), body.email, new Date(Date.now() + CODE_LIMIT_MS)])
        }else{
          const diffrens = session[0].expiresAt.getTime() - new Date().getTime()
          const minute = Math.trunc((diffrens / 1000) / 60)
          const seconds = String(Math.ceil((diffrens / 1000) % 60)).padStart(2, '0')
          throw new ConflictException(`Повторите через ${minute}:${seconds}`)
        }
      }else{
        const code = crypto.randomInt(0, 999999).toString().padStart(6, '0')
        await this.transporter.sendMail({
          from: process.env.SMTP_USER,
          to: body.email,
          text: `Код для подтверждения ${body.email} : ${code}`,
          subject: "Регистрация в Canvas"
        })
        await this.EmailRepositoryForReg.query('INSERT INTO "EmailEntetyForReg" (code, email, "expiresAt") VALUES($1, $2, $3)', [ await bcrypt.hash(code, 10), body.email, new Date(Date.now() + CODE_LIMIT_MS)])
      }
    }else{
      throw new ConflictException('этот email уже используется')
    }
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
  async SendEmail(body: SendMessageDto){
    await this.transporter.sendMail({
      from: process.env.SMTP_USER,
      to: body.email,
      text: body.massege,
      subject: body.header
    })
  }

  
}
