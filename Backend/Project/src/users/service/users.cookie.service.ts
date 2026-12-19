import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { SessionEntity } from "../entities/cookie.entity.js";
import { Repository } from "typeorm";
import crypto from 'node:crypto';
import { SESSION_LIMIT_MS } from "../../const/consts.js";
import { DelAllSessionDto } from "../dto/cookie.dto.js";

@Injectable()
export class SessionService{
    constructor(@InjectRepository(SessionEntity) private SessionRepository: Repository<SessionEntity>){}

    async CreateSession(userId: number){
        const token = await crypto.randomBytes(30).toString('hex')
        const expriesAt = new Date(Date.now() + SESSION_LIMIT_MS)
        await this.SessionRepository.query('INSERT INTO "SessionCookie" ("userId", "expiresAt", token, active) VALUES ($1, $2, $3, $4)',[userId, expriesAt, token, true])
        const session = await this.SessionRepository.query('SELECT * FROM "SessionCookie" WHERE token = $1',[token])
        return session[0].token
    }

    async FindSession(token: string){
        const session = await this.SessionRepository.query('SELECT * FROM "SessionCookie" WHERE token = $1',[token])
        if(session[0]){ 
            return session
        }else{
            return false
        }
    }
    
    async Exite(token: string){
        const userId = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" where token = $1',[token])
        if(!userId[0].userId) throw new NotFoundException('сессия не найдена')
        return await this.SessionRepository.query('UPDATE "SessionCookie" SET active = $2 WHERE token = $1 AND "userId" = $3',[token, false, userId[0].userId])
    }
    
    async ExiteFormAll(token: string){
        const userId = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" where token = $1',[token])
        if(!userId[0].userid) throw new NotFoundException('сессия не найдена')
        await this.SessionRepository.query('UPDATE "SessionCookie" SET active = $2 WHERE "userId" = $1',[userId[0].userId, false])  
    }
    
    async GetUserId(token: string){
        const session = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
        if(session[0].userId) return session[0].userId 
        else throw new NotFoundException('сессия не найдена')
    }

}