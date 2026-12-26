import { CookieUtils } from '../../../common/utils/cookie.js';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NotesEntity } from '../entities/note.entity.js';
import { Repository } from 'typeorm';
import { CreateNoteDto } from '../dto/create-note.dto.js';
import { Users } from '../../users/entities/user.entity.js';
import { Notes } from '../../../common/interfaces/interfaces.js';
import { UpdateNoteDto } from '../dto/update-note.dto.js';

@Injectable()
export class NotesService {
  constructor(@InjectRepository(NotesEntity) private NotesRepository: Repository<NotesEntity>, private readonly cookieUtils: CookieUtils, @InjectRepository(Users) private UserRepository: Repository<Users>){}

  async CreateNote(body: CreateNoteDto, token: string){
    const userId = await this.cookieUtils.requireUserId(token)
    const creatednote:NotesEntity[] = await this.NotesRepository.query('INSERT INTO "Notes" (title, text, name, notedate, "userId") VALUES($1, $2, $3, $4, $5) RETURNING * ',[body.title, body.text, body.name, new Date, userId])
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
  }
  
  async EditeNote(body: UpdateNoteDto, token: string){
    const userId = await this.cookieUtils.requireUserId(token)
    const updatenote = await this.NotesRepository.query('UPDATE "Notes" SET title = $1, text = $2, name = $3 WHERE id = $4 AND "userId" = $5 RETURNING * ',[body.title, body.text, body.name, body.id, userId])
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
  }
  
  async DeleteNote(id: number, token: string){
    const userId = await this.cookieUtils.requireUserId(token)
    const delnote = await this.NotesRepository.query('DELETE FROM "Notes" WHERE "userId" = $1 AND id = $2 RETURNING id',[userId, id])
    return {id: delnote[0].id}
    
  }
  
}
