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
        await this.SessionRepository.query('INSERT INTO "SessionCookie" ("userId", "expiresAt", token) VALUES ($1, $2, $3)',[userId, expriesAt, token])
        const session = await this.SessionRepository.query('SELECT * FROM "SessionCookie" WHERE token = $1',[token])
        return session[0].token
    }

    async FindSession(token: string){
        const session = await this.SessionRepository.query('SELECT * FROM "SessionCookie" WHERE token = $1',[token])
        if(session[0]){
            return session[0].userId
        }else{
            return false
        }
    }
    
    async DelSession(token: string){
        return await this.SessionRepository.query('DELETE FROM "SessionCookie" WHERE token = $1',[token])
    }
    
    async DelAllSession(body:DelAllSessionDto){
        for(let i: number = 0;i < body.token.length; i++){
            await this.SessionRepository.query('DELETE FROM "SessionCookie" WHERE token = $1',[body.token[i]])
        }
    }
    

}