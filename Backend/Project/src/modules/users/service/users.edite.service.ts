import { CookieUtils } from '../../../common/utils/cookie.js';
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from '../entities/user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dto/create-user.dto.js';
import bcrypt from 'bcrypt';
import { EmailDto } from '../dto/finduserbyemail.js';
import { LoginDto, PasswordDto } from '../dto/logindto.js';
import { FullUser, Notes, Plans, sessions } from '../../../common/interfaces/interfaces.js';
import { PlansEntity } from '../../plans/entities/plan.entity.js';
import { NotesEntity } from '../../notes/entities/note.entity.js';

@Injectable()
export class UsersEditService {
    constructor(
        @InjectRepository(Users) private UserRepository: Repository<Users>,
        @InjectRepository(NotesEntity) private NotesRepository: Repository<NotesEntity>,
        @InjectRepository(PlansEntity) private PlansRepository: Repository<PlansEntity>,
        private readonly cookieUtils: CookieUtils,
    ){}
    
    
    async UpadePassword(body: PasswordDto, token: string){
        const userId = await this.cookieUtils.requireUserId(token)
        const hash = await bcrypt.hash(body.password, 10)
        await this.UserRepository.query('UPDATE "Users" SET password = $1 WHERE id = $2',[hash, userId])
    }

    async swithTwoStepAuth(){

    }
    
}