import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { SessionEntity } from "../entities/cookie.entity.js";
import { Repository } from "typeorm";
import crypto from 'node:crypto';
import { SESSION_LIMIT_MS } from "../../const/consts.js";
import { UAParser } from "ua-parser-js";
import { Reader } from "@maxmind/geoip2-node";

@Injectable()
export class SessionService{
    constructor(@InjectRepository(SessionEntity) private SessionRepository: Repository<SessionEntity>){}

    async CreateSession(userId: number, userAgent: string, ip: string){
        const token = await crypto.randomBytes(30).toString('hex')
        const expriesAt = new Date(Date.now() + SESSION_LIMIT_MS)
        const parserd = new UAParser(userAgent).getResult()
        const os = parserd.os.name ?? null
        const browser = parserd.browser.name ?? null
        let city: string | null = null
        try{
            if(ip === '::1' || ip === '127.0.0.1') city = 'localhost'
            else{
                const reader = await Reader.open('./data/GeoLite2-City.mmdb')
                const place = reader.city(ip) ?? null
                city = place.city?.names.ru ?? place.city?.names.en ?? null
            }
        }catch(err){
            if(!(err instanceof Error) || err.name !== 'AddressNotFoundError') throw new Error('не известная ошибка')
        }
        const session = await this.SessionRepository.query('INSERT INTO "SessionCookie" ("userId", "expiresAt", token, active, os, browser, city, created_date) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING token',[userId, expriesAt, token, true, os, browser, city, new Date()])
        return session[0].token
    }
    

    async FindSession(token: string){
        const session:SessionEntity[] = await this.SessionRepository.query('SELECT * FROM "SessionCookie" WHERE token = $1',[token])
        if(session[0]){ 
            return session[0]
        }else{
            throw new NotFoundException('сессия не найдена')
        }
    }
    
    async Exite(token: string){
        const userId = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" where token = $1',[token])
        if(!userId[0].userId) throw new NotFoundException('сессия не найдена')
        return await this.SessionRepository.query('UPDATE "SessionCookie" SET active = $2 WHERE token = $1 AND "userId" = $3',[token, false, userId[0].userId])
    }
    
    async ExiteFormAll(token: string){
        const userId = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" where token = $1',[token])
        // if (!userId[0]?.userId) throw new NotFoundException('сессия не найдена')
        if(!userId[0].userid) throw new NotFoundException('сессия не найдена')
        await this.SessionRepository.query('UPDATE "SessionCookie" SET active = $2 WHERE "userId" = $1',[userId[0].userId, false])  
    }
    
    async GetUserId(token: string){
        const session = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
        if(session[0].userId) return session[0].userId 
        else throw new NotFoundException('сессия не найдена')
    }

}