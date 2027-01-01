import { CookieUtils } from '../../../common/utils/cookie.js';
import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { AuthSessionEntity } from "../entities/authsession.entity.js";
import { Repository } from "typeorm";
import crypto from 'node:crypto';
import { EDITE_PASSWORD_SESSION_LIMIT, SESSION_LIMIT_MS } from "../../../common/const/consts.js";
import { UAParser } from "ua-parser-js";
import { Reader } from "@maxmind/geoip2-node";
import { EditePasswordSessionEntity } from '../entities/editepassword.token.entity.js';

@Injectable()
export class SessionService{
    constructor(
        private readonly cookieUtils: CookieUtils,
        @InjectRepository(AuthSessionEntity) private authSessionRepository: Repository<AuthSessionEntity>,
        @InjectRepository(EditePasswordSessionEntity) private EditePasswordSessionRepository: Repository<EditePasswordSessionEntity>
    ){}

    async CreateAuthSession(userId: number, userAgent: string, ip: string){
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
        const session:Pick<AuthSessionEntity, 'token' | 'id'>[] = await this.authSessionRepository.query(
            'INSERT INTO "authsession" ("userId", "expiresAt", token, active, os, browser, city, created_date) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING token, id'
            ,[userId, expriesAt, token, true, os, browser, city, new Date()])
        return session[0]
    }
    
    async FindSession(token: string){
        const session:AuthSessionEntity[] = await this.authSessionRepository.query('SELECT * FROM "authsession" WHERE token = $1',[token])
        if(session[0]){ 
            return session[0]
        }else{
            throw new NotFoundException('сессия не найдена')
        }
    }
    
    async ExiteAuth(token: string){
        const userId = await this.cookieUtils.requireUserId(token)
        return await this.authSessionRepository.query('UPDATE "authsession" SET active = $2 WHERE token = $1 AND "userId" = $3',[token, false, userId])
    }
    
    async ExiteFormAllAuth(token: string){
        const userId = await this.cookieUtils.requireUserId(token)
        await this.authSessionRepository.query('UPDATE "authsession" SET active = $2 WHERE "userId" = $1',[userId, false])
    }

    async CreateEditePasswordSession(authToken: string){
        const userId = await this.cookieUtils.requireUserId(authToken)
        const token = await crypto.randomBytes(30).toString('hex')
        const expriesAt = new Date(Date.now() + EDITE_PASSWORD_SESSION_LIMIT)
        const session:Pick<EditePasswordSessionEntity, 'token' | 'id'>[] = await this.authSessionRepository.query(
            'INSERT INTO "edite_password_session" ("userId", "expiresAt", token, created_date, "authToken") VALUES ($1, $2, $3, $4, $5) RETURNING token, id',
            [userId, expriesAt, token, new Date(), authToken])
            return session[0].token
        }
        
        async killEditePasswordSession(sessionToken: string, authToken: string){
        const userId = await this.cookieUtils.requireUserId(authToken)
        await this.EditePasswordSessionRepository.query(
            'DELETE FROM "edite_password_session" WHERE token = $1 AND "userId" = $2',
            [sessionToken, userId]
        )
    }

    async FindEditePasswordSession(token: string){
        const session:EditePasswordSessionEntity[] = await this.authSessionRepository.query('SELECT * FROM "edite_password_session" WHERE token = $1',[token])
        if(session[0]){ 
            return session[0]
        }else{
            throw new NotFoundException('сессия не найдена')
        }
    }

}