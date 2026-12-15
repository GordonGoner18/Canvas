import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcrypt';
import crypto from 'node:crypto';
import { Repository } from 'typeorm';
import { CODE_LIMIT_MS, SESSION_LIMIT_MS } from '../../const/consts.js';
import { SessionEntity } from '../../users/entities/cookie.entity.js';
import { Users } from '../../users/entities/user.entity.js';
import type { CheckcodeForEditeDto } from '../dto/create-email.dto.js';
import { EditeSessionEntety } from '../entities/editesession.entity.js';
import { EditeCodeEntity } from '../entities/email.entity.js';
import { RegEmailService } from './regemail.service.js';

@Injectable()
export class EmailEditeService{
  constructor(
      @InjectRepository(Users) private UsersRepository: Repository<Users>,
      @InjectRepository(EditeSessionEntety) private EditeSessionRepository: Repository<EditeSessionEntety>,
      @InjectRepository(SessionEntity) private SessionRepository: Repository<SessionEntity>,
      @InjectRepository(EditeCodeEntity) private EditeCodeRepository: Repository<EditeCodeEntity>,
      private readonly regEmailService: RegEmailService,
  ){}

  async SendEmailForEdite(token: string){
    const session = await this.SessionRepository.query('SELECT * FROM "SessionCookie" WHERE token = $1',[token])
    if (!session[0]) throw new ConflictException('сессия не найдена')
    const user = await this.UsersRepository.query('SELECT * FROM "Users" WHERE id = $1',[session[0].userId])
    if(user[0]){
      const code = await this.EditeCodeRepository.query('SELECT * FROM "CodeEdite" WHERE "userId" = $1',[user[0].id])
      if(code[0]){
        if(code[0].expiresAt.getTime() <= new Date().getTime()){
          await this.EditeCodeRepository.query('DELETE FROM "CodeEdite" WHERE "userId" = $1 AND code = $2',[user[0].id, code[0].code])
          const newcode = crypto.randomInt(0, 999999).toString().padStart(6, '0')
          await this.regEmailService.SendEmail({
            email: user[0].email,
            massege: `Код для подтверждения ${user[0].email} : ${newcode} если это не вы то немедлено смениет пароль`,
            header: `Смена пароля в Canvas`
          })
          await this.EditeCodeRepository.query('INSERT INTO "CodeEdite" (code, "userId", "expiresAt") VALUES($1, $2, $3)', [ await bcrypt.hash(newcode, 10), user[0].id, new Date(Date.now() + CODE_LIMIT_MS)])
        }else{
          const diffrens = code[0].expiresAt.getTime() - new Date().getTime()
          const minute = Math.trunc((diffrens / 1000) / 60)
          const seconds = String(Math.ceil((diffrens / 1000) % 60)).padStart(2, '0')
          throw new ConflictException(`Повторите через ${minute}:${seconds}`)
        }
      }else{
        const newcode = crypto.randomInt(0, 999999).toString().padStart(6, '0')
        await this.regEmailService.SendEmail({
          email: user[0].email,
          massege: `Код для подтверждения ${user[0].email} : ${newcode} если это не вы то немедлено смениет пароль`,
          header: `Смена пароля в Canvas`
        })
        await this.EditeCodeRepository.query('INSERT INTO "CodeEdite" (code, "userId", "expiresAt") VALUES($1, $2, $3)', [await bcrypt.hash(newcode, 10), user[0].id, new Date(Date.now() + CODE_LIMIT_MS)])
      }
    }else{
      throw new ConflictException('пользователь не найден')
    }
  }
  
  async CheckCodeForEdite(body:CheckcodeForEditeDto, token: string){
    const userId = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
    if(!userId[0]){
      throw new ConflictException('сессия не найдена')
    }else{
      const code = await this.EditeCodeRepository.query('SELECT * FROM "CodeEdite" WHERE "userId" = $1',[userId[0].userId])
      if(code[0]){
        if(code[0].expiresAt.getTime() >= Date.now()){
          if(await bcrypt.compare(body.code, code[0].code)){
            const token = crypto.randomBytes(30).toString('hex')
            const expriesAt = new Date(Date.now() + SESSION_LIMIT_MS)
            const editesession = await this.EditeSessionRepository.query('INSERT INTO "EditeSessionEntity" ("userId", token, "expiresAt") VALUES ($1, $2, $3) RETURNING token',[userId[0].userId,token,expriesAt])
            return editesession[0].token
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

  async DelSession(authtoken: string, sessiontoken: string){
    const userId = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[authtoken])
    if(userId[0].userId){
      const deleditesession = await this.EditeSessionRepository.query('DELETE FROM "EditeSessionEntity" WHERE "userId" = $1 and token = $2',[userId[0].userId, sessiontoken])
      if(!deleditesession) throw new BadRequestException('не получилось удалить сессию')
      else return true
    }else throw new NotFoundException('сессия не найдена')
  }
    
}
