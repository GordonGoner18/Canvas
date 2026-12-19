import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from '../entities/user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dto/create-user.dto.js';
import bcrypt from 'bcrypt';
import { EmailDto } from '../dto/finduserbyemail.js';
import { LoginDto, PasswordDto } from '../dto/logindto.js';
import { FullUser, Notes, Plans } from '../../interfaces/interfaces.js';
import { PlansEntity } from '../../plans/entities/plan.entity.js';
import { NotesEntity } from '../../notes/entities/note.entity.js';
import { SessionEntity } from '../entities/cookie.entity.js';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(Users) private UserRepository: Repository<Users>,
        @InjectRepository(NotesEntity) private NotesRepository: Repository<NotesEntity>,
        @InjectRepository(PlansEntity) private PlansRepository: Repository<PlansEntity>,
        @InjectRepository(SessionEntity) private AuthSesson: Repository<SessionEntity>,
    ){}
    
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
            const plans: PlansEntity[] = await this.PlansRepository.query('SELECT * FROM "Plans" WHERE "userId" = $1',[user[0].id])
            const notes:NotesEntity[] = await this.NotesRepository.query('SELECT * FROM "Notes" WHERE "userId" = $1',[user[0].id])
            const processpalns:Plans[] = plans.map((plan)=>({
                plandate: plan.plandate,
                until: plan.until, 
                value: {
                    title: plan.title,
                    text: plan.text,
                },
                checked: plan.checked,
                checkdate: plan.checkdate,
                id: plan.id,
            }))
            const processnote:Notes[] = notes.map((note)=>({
                notedate: note.notedate,
                value: {
                    title: note.title,
                    text: note.text,
                    name: note.name,
                },
                id: note.id
            }))
            if(await bcrypt.compare(body.password, user[0].password)){
                const FullUser:FullUser = {
                    id: user[0].id,
                    name: user[0].name,
                    email: user[0].email,
                    regdate: user[0].regdate,
                    note: processnote,
                    plans: processpalns,
                    lastpasswordchange: user[0].lastpasswordchange,
                }
                return FullUser
            }else{
                throw new ConflictException('не верный пароль')
            }
        }else{
            throw new NotFoundException('пользователь не найден')
        }
    }
    
    
    async GetUsesById(id: number){
        const user = await this.UserRepository.query('SELECT * FROM "Users" WHERE id = $1',[id])
        if(user[0]){
            const plans: PlansEntity[] = await this.PlansRepository.query('SELECT * FROM "Plans" WHERE "userId" = $1',[user[0].id])
            const notes:NotesEntity[] = await this.NotesRepository.query('SELECT * FROM "Notes" WHERE "userId" = $1',[user[0].id])
            const processpalns:Plans[] | [] = plans.length > 0 ? plans.map((plan)=>({
                plandate: plan.plandate,
                until: plan.until, 
                value: {
                    title: plan.title,
                    text: plan.text,
                },
                checked: plan.checked,
                checkdate: plan.checkdate,
                id: plan.id,
            })) : []
            const processnote:Notes[] | [] = notes.length > 0 ? notes.map((note)=>({
                notedate: note.notedate,
                value: {
                    title: note.title,
                    text: note.text,
                    name: note.name,
                },
                id: note.id
            })) : []
            const FullUser: Omit<FullUser, 'id'> = {
                name: user[0].name,
                email: user[0].email,
                regdate: user[0].regdate,
                note: processnote,
                plans: processpalns,
                lastpasswordchange: user[0].lastpasswordchange,
            }
            return FullUser
        }else{
            throw new NotFoundException()
        }
    }
    
    async CheckPassword(body: PasswordDto,token: string){
        const userId = await this.AuthSesson.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
        if(userId[0].userId){
            const user = await this.UserRepository.query('SELECT password FROM "Users" WHERE id = $1',[userId[0].userId])
            if(user[0].password){
                if(await bcrypt.compare(body.password, user[0].password)){
                    return true
                }else throw new ConflictException('не верный паароль')
            }else throw new NotFoundException('пользователь не найден')
        }else throw new NotFoundException('сессия не найдена')
    }

    async UpadePassword(body: PasswordDto, token: string){
        const userId = await this.AuthSesson.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
        const hash = await bcrypt.hash(body.password, 10)
        await this.UserRepository.query('UPDATE "Users" SET password = $1 WHERE id = $2',[hash,userId[0].userId])
    }
    
}
