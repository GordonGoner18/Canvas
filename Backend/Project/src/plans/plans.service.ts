import { Injectable, NotFoundException } from '@nestjs/common';
import { Users } from '../users/entities/user.entity.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Plans } from '../interfaces/interfaces.js';
import { CreatePlanDto } from './dto/create-plan.dto.js';
import { PlansEntity } from './entities/plan.entity.js';
import { SessionEntity } from '../users/entities/cookie.entity.js';

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(Users) private UserRepository: Repository<Users>,
    @InjectRepository(PlansEntity) private PlansRepository: Repository<PlansEntity>,
    @InjectRepository(SessionEntity) private readonly SessionRepository: Repository<SessionEntity>,
  ) {}

  async CreatePlan(body: CreatePlanDto, token: string){
    const session = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
    const user = await this.UserRepository.query('SELECT id FROM "Users" WHERE id = $1',[session[0].userId])
    if(user[0]){
      const newplan: {id:number}[] = await this.PlansRepository.query('INSERT INTO "Plans" (title, text, plandate, until, "userId") VALUES ($1, $2, $3, $4, $5) RETURNING id',[body.value.title, body.value.text, new Date(), body.until, user[0].id])
      const plan: Plans = {
        plandate: new Date(),
        until: body.until,
        value: {
          title: body.value.title,
          text: body.value.text,
        },
        checked: false,
        checkdate: null,
        id: newplan[0].id,
      }
      return plan
    }else{
      throw new NotFoundException('Пользователь не найден')
    }
  }
  
  async CheckPaln(id: number, token: string){
    const session = await this.SessionRepository.query('SELECT "userId" FROM "SessionCookie" WHERE token = $1',[token])
    const user = await this.UserRepository.query('SELECT id FROM "Users" WHERE id = $1',[session[0].userId])
    const plan = await this.PlansRepository.query('SELECT checked, checkdate FROM "Plans" WHERE id = $1 AND "userId" = $2',[id, user[0].id])
    let updatedplan;
    if(plan[0].checkdate){
      updatedplan = await this.PlansRepository.query('UPDATE "Plans" SET checked = $1 WHERE id = $2 AND "userId" = $3 RETURNING *',[!plan[0].checked,id, user[0].id])
    }else{
      updatedplan = await this.PlansRepository.query('UPDATE "Plans" SET checked = $1, checkdate = $2 WHERE id = $3 AND "userId" = $4 RETURNING *',[true, new Date(), id, user[0].id])
    }
    const newpaln: Plans = {
      plandate: updatedplan[0][0].plandate,
      until: updatedplan[0][0].until,
      value: {title: updatedplan[0][0].title, text: updatedplan[0][0].text},
      checked: updatedplan[0][0].checked,
      checkdate: updatedplan[0][0].checkdate,
      id: updatedplan[0][0].id,
    }
    return newpaln
  }
  
}
