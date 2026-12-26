import { CookieUtils } from '../../../common/utils/cookie.js';
import { Injectable } from '@nestjs/common';
import { Users } from '../../users/entities/user.entity.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Plans } from '../../../common/interfaces/interfaces.js';
import { CreatePlanDto } from '../dto/create-plan.dto.js';
import { PlansEntity } from '../entities/plan.entity.js';

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(Users) private UserRepository: Repository<Users>,
    @InjectRepository(PlansEntity) private PlansRepository: Repository<PlansEntity>,
    private readonly cookieUtils: CookieUtils,
  ) {}

  async CreatePlan(body: CreatePlanDto, token: string){
    const userId = await this.cookieUtils.requireUserId(token)
    const newplan:PlansEntity[] = await this.PlansRepository.query('INSERT INTO "Plans" (title, text, plandate, until, "userId") VALUES ($1, $2, $3, $4, $5) RETURNING *',[body.value.title, body.value.text, new Date(), body.until, userId])
    const plan: Plans = {
      plandate: newplan[0].plandate,
      until: newplan[0].until,
      value: {
        title: newplan[0].title,
        text: newplan[0].text,
      },
      checked: newplan[0].checked,
      checkdate: newplan[0].checkdate,
      id: newplan[0].id,
    }
    return plan
  }
  
  async CheckPaln(id: number, token: string){
    const userId = await this.cookieUtils.requireUserId(token)
    const plan = await this.PlansRepository.query('SELECT checked, checkdate FROM "Plans" WHERE id = $1 AND "userId" = $2',[id, userId])
    let updatedplan;
    if(plan[0].checkdate){
      updatedplan = await this.PlansRepository.query('UPDATE "Plans" SET checked = $1, checkdate = $2 WHERE id = $3 AND "userId" = $4 RETURNING *',[!plan[0].checked, null, id, userId])
    }else{
      updatedplan = await this.PlansRepository.query('UPDATE "Plans" SET checked = $1, checkdate = $2 WHERE id = $3 AND "userId" = $4 RETURNING *',[!plan[0].checked, new Date(), id, userId])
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
