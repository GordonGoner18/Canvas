import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from '../entities/user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dto/create-user.dto.js';
import bcrypt from 'bcrypt';
import { LoginDto, PasswordDto } from '../dto/logindto.js';
import { RawUser } from '../../../common/interfaces/interfaces.js';
import { PlansEntity } from '../../plans/entities/plan.entity.js';
import { NotesEntity } from '../../notes/entities/note.entity.js';
import { AuthSessionEntity } from '../entities/authsession.entity.js';
import { getFullUser, getFullUserWithId } from '../../../common/utils/formatuser.js';
import { CookieUtils } from '../../../common/utils/cookie.js';
import { GetUser } from '../../../common/utils/getuser.js';


@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(Users) private UserRepository: Repository<Users>,
        private readonly cookieUtils: CookieUtils,
        private readonly GetUser: GetUser
    ){}

    async CreateUser(body: CreateUserDto){
        const user:Users[] = await this.UserRepository.query('SELECT * FROM "Users" WHERE email = $1',[body.email])
        if(!user[0]){
            const hash = await bcrypt.hash(body.password, 10)
            await this.UserRepository.query('INSERT INTO "Users" (name, password, email, regdate) VALUES ($1, $2, $3, $4)',[body.name, hash, body.email, new Date()])
        }else{
            throw new ConflictException('Этот email уже используется')
        }
    }
    
    async login(body: LoginDto, token: string){
        const user:Users[] = await this.UserRepository.query('SELECT * FROM "Users" WHERE email = $1',[body.email])
        if(user[0]){
            const moreUser = await this.GetUser.getRawAllById(user[0].id)
            if(await bcrypt.compare(body.password, user[0].password)){
                const data: RawUser & {token: string} = {
                    ...moreUser,
                    token: token,
                }
                return getFullUserWithId(data)
            }else throw new ConflictException('не верный пароль')
        }else throw new NotFoundException('пользователь не найден')
    }
    
    
    async Authentication(token: string){
        const userId = await this.cookieUtils.requireUserId(token)
        const user = await this.GetUser.getRawAllById(userId)
        if(user.user){
            const data: RawUser & {token: string} = {
                ...user,
                token: token,
            }
            return getFullUser(data)
        }else{
            throw new NotFoundException('пользователь не найден')
        }
    }
    
    async CheckPassword(body: PasswordDto,token: string){
        const userId = await this.cookieUtils.requireUserId(token)
        if(userId){
            const user = await this.UserRepository.query('SELECT password FROM "Users" WHERE id = $1',[userId])
            if(user[0].password){
                if(await bcrypt.compare(body.password, user[0].password)){
                    return true
                }else throw new ConflictException('не верный паароль')
            }else throw new NotFoundException('пользователь не найден')
        }else throw new NotFoundException('сессия не найдена')
    }
    
}
