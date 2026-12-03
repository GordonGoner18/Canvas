import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import bcrypt from 'bcrypt';
import { EmailDto } from './dto/finduserbyemail.js';
import { LoginDto } from './dto/logindto.js';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(Users) private UserRepository: Repository<Users>){}
    
    async CreateUser(body: CreateUserDto){
        const user = await this.UserRepository.query('SELECT * FROM "Users" WHERE email = $1',[body.email])
        if(!user[0]){
            const hash = await bcrypt.hash(body.password, 10)
            await this.UserRepository.query('INSERT INTO "Users" (name, password, email, regdate) VALUES ($1, $2, $3, $4)',[body.name, hash, body.email, new Date()])
        }else{
            throw new ConflictException('Этот email уже используется')
        }
    }
    
    async FindUserByEmial(body: EmailDto){
        const user = await this.UserRepository.query('SELECT * FROM "Users" WHERE email = $1',[body.email])
        return user
    }
    
    
    async GetUser(body: LoginDto){
        const user = await this.UserRepository.query('SELECT * FROM "Users" WHERE email = $1',[body.email])
        if(user[0]){
            if(await bcrypt.compare(body.password, user[0].password)){
                return {email: user.email, name: user.name, regdate: user.regdate}
            }else{
                throw new ConflictException('не верный пароль')
            }
        }else{
            throw new NotFoundException('пользователь не найден')
        }
    }
}
