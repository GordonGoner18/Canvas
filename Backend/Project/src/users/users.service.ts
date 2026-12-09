import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NotesEntity, PlansEntity, Users } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import bcrypt from 'bcrypt';
import { EmailDto } from './dto/finduserbyemail.js';
import { LoginDto } from './dto/logindto.js';
import { FullUser, Notes, Plans } from '../interfaces/interfaces.js';
import { CreateNoteDto, CreatePlanDto } from './dto/create-note-and-plans-dto.js';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(Users) private UserRepository: Repository<Users>,@InjectRepository(NotesEntity) private NotesRepository: Repository<NotesEntity>,@InjectRepository(PlansEntity) private PlansRepository: Repository<PlansEntity>){}
    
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
                const FullUser:FullUser = {
                    id: user[0].id,
                    name: user[0].name,
                    email: user[0].email,
                    regdate: user[0].regdate,
                    note: user[0].note,
                    plans: user[0].plans
                }
                return FullUser
            }else{
                throw new ConflictException('не верный пароль')
            }
        }else{
            throw new NotFoundException('пользователь не найден')
        }
    }

    async CreateNote(body: CreateNoteDto){
        const user = await this.UserRepository.query('SELECT id FROM "Users" WHERE email = $1',[body.email])
        if(user[0]){
            await this.NotesRepository.query('INSERT INTO "Notes" (title, text, notedate, "userId") VALUES ($1, $2, $3, $4)',[body.title, body.text, new Date(), user[0].id])
            const note: Notes = {
                notedate: new Date(),
                value: {
                    title: body.title,
                    text: body.text,
                }
            }
            return note
        }else{
            throw new NotFoundException('Пользователь не найден')
        }
    }

    async CreatePlan(body: CreatePlanDto){
        const user = await this.UserRepository.query('SELECT id FROM "Users" WHERE email = $1',[body.email])
        if(user[0]){
            await this.PlansRepository.query('INSER INTO "Notes" (title, text, plandate, checked, checkdate, until, "userId") VALUES ($1, $2, $3, $4, $5, $6)',[body.title, body.text, new Date(), body.checked, body.until, user[0].id])
            const plan: Plans = {
                plandate: new Date(),
                until: body.until,
                value: {
                    title: body.title,
                    text: body.text,
                },
                checked: body.checked,
                checkdate: body.checkdate,
            }
        return plan
        }else{
            throw new NotFoundException('Пользователь не найден')
        }
    }

    async GetUsesById(id: number){
        const user = await this.UserRepository.query('SELECT * FROM "Users" WHERE id = $1',[id])
        const FullUser:FullUser = {
            id: user[0].id,
            name: user[0].name,
            email: user[0].email,
            regdate: user[0].regdate,
            note: user[0].note,
            plans: user[0].plans
        }
        return FullUser
    }

}
