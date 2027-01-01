import { formatUser } from '../../../common/utils/formatuser.js';
import { CookieUtils } from '../../../common/utils/cookie.js';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from '../entities/user.entity.js';
import { Repository } from 'typeorm';
import bcrypt from 'bcrypt';
import { PasswordDto } from '../dto/logindto.js';
import { AuthSessionEntity } from '../entities/authsession.entity.js';
import { GetUser } from '../../../common/utils/getuser.js';
import { EmailDto } from '../dto/finduserbyemail.js';

@Injectable()
export class UsersEditService {
    constructor(
        @InjectRepository(Users) private UserRepository: Repository<Users>,
        @InjectRepository(AuthSessionEntity) private AuthRepository: Repository<AuthSessionEntity>,
        private readonly cookieUtils: CookieUtils,
        private readonly GetUser: GetUser,
    ){}
    
    
    async UpadePassword(body: PasswordDto, token: string){
        const userId = await this.cookieUtils.requireUserId(token)
        const hash = await bcrypt.hash(body.password, 10)
        await this.UserRepository.query('UPDATE "Users" SET password = $1 WHERE id = $2',[hash, userId])
    }
    
    async swithTwoStepAuth(token: string){
        const userId = await this.cookieUtils.requireUserId(token)
        const user:Users[] = await this.AuthRepository.query('SELECT "tostepauth" FROM "Users" WHERE id = $1',[userId])
        await this.UserRepository.query('UPDATE "Users" SET tostepauth = $1 WHERE id = $2',[!user[0].tostepauth, userId])
        const updatedUser = await this.GetUser.getRawAllById(userId)
        return formatUser({ ...updatedUser},token)
    }
    
    async EditeEmial(email: string, authtoken: string){
        const userId = await this.cookieUtils.requireUserId(authtoken)
        await this.UserRepository.query('UPDATE "Users" SET email = $1 WHERE id = $2',[email, userId])
        const rawuser = await this.GetUser.getRawAllById(userId)
        return formatUser(rawuser, authtoken)
    }

}