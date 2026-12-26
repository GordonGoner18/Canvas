import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { NotesEntity } from "../../modules/notes/entities/note.entity.js";
import { PlansEntity } from "../../modules/plans/entities/plan.entity.js";
import { AuthSessionEntity } from "../../modules/users/entities/authsession.entity.js";
import { Users } from "../../modules/users/entities/user.entity.js";
import type { RawUser } from "../interfaces/interfaces.js";

@Injectable()
export class GetUser {
    constructor(
        @InjectRepository(Users) private UserRepository: Repository<Users>,
        @InjectRepository(NotesEntity) private NotesRepository: Repository<NotesEntity>,
        @InjectRepository(PlansEntity) private PlansRepository: Repository<PlansEntity>,
        @InjectRepository(AuthSessionEntity) private authSessionRepository: Repository<AuthSessionEntity>,
    ){}
    
    async getRawAllById(id: number):Promise<RawUser>{
        const user:Users[] = await this.UserRepository.query('SELECT * FROM "Users" WHERE id = $1',[id])
        const plans: PlansEntity[] = await this.PlansRepository.query('SELECT * FROM "Plans" WHERE "userId" = $1',[user[0].id])
        const notes:NotesEntity[] = await this.NotesRepository.query('SELECT * FROM "Notes" WHERE "userId" = $1',[user[0].id])
        const sessions:AuthSessionEntity[] = await this.authSessionRepository.query('SELECT * FROM "authsession" WHERE "userId" = $1',[user[0].id])
        const info: RawUser = {
            user: user[0],
            plans: plans,
            notes: notes,
            sessions: sessions,
        }
        return info
    }



}   