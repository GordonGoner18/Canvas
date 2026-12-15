import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NotesEntity } from '../entities/note.entity.js';
import { Repository } from 'typeorm';
import { CreateNoteDto } from '../dto/create-note.dto.js';
import { SessionEntity } from '../../users/entities/cookie.entity.js';
import { Users } from '../../users/entities/user.entity.js';
import { Notes } from '../../interfaces/interfaces.js';
import { UpdateNoteDto } from '../dto/update-note.dto.js';

@Injectable()
export class NotesService {
  constructor(@InjectRepository(NotesEntity) private NotesRepository: Repository<NotesEntity>, @InjectRepository(SessionEntity) private SessionRepository: Repository<SessionEntity>, @InjectRepository(Users) private UserRepository: Repository<Users>){}

  async CreateNote(body: CreateNoteDto, token: string){
    const userId = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
    if(userId[0]){
      const creatednote:NotesEntity[] = await this.NotesRepository.query('INSERT INTO "Notes" (title, text, name, notedate, "userId") VALUES($1, $2, $3, $4, $5) RETURNING * ',[body.title, body.text, body.name, new Date, userId[0].userId])
      const newnote:Notes = {
        notedate: creatednote[0].notedate,
        value: {
          title: creatednote[0].title,
          text: creatednote[0].text,
          name: creatednote[0].name,
        },
        id: creatednote[0].id
      }
      return newnote
    }else{
      throw new NotFoundException('сессия не найдена')
    }
  }
  
  async EditeNote(body: UpdateNoteDto, token: string){
    const userId = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
    if(userId[0]){
      const updatenote = await this.NotesRepository.query('UPDATE "Notes" SET title = $1, text = $2, name = $3 WHERE id = $4 AND "userId" = $5 RETURNING * ',[body.title, body.text, body.name, body.id, userId[0].userId])
      const newnote:Notes = {
        notedate: updatenote[0][0].notedate,
        value: {
            title: updatenote[0][0].title,
            text: updatenote[0][0].text,
            name: updatenote[0][0].name,
        },
        id: updatenote[0][0].id,
      }
      return newnote
    }else{
      throw new NotFoundException('сессия не найдена')
    }
  }
  
  async DeleteNote(id: number, token: string){
    const userId = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
    if(userId[0]){
      const delnote = await this.NotesRepository.query('DELETE FROM "Notes" WHERE "userId" = $1 AND id = $2 RETURNING id',[userId[0].userId, id])
      return {id: delnote[0].id}
    }else{
      throw new NotFoundException('сессия не найдена')
    }
    
  }
  
}
