import { Body, Controller, NotFoundException, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { PlansService } from "./plans.service.js";
import { CreatePlanDto } from "./dto/create-plan.dto.js";
import type { Request } from 'express';
import { SESSION_COOKIE_NAME } from "../const/consts.js";
import { AuthGuard } from "../guards/auth.guard.js";



@Controller('api/plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @UseGuards(AuthGuard)
  @Post('createplan')
  async CreatePlan(@Body() body: CreatePlanDto,@Req() req: Request){
    const token = req.cookies[SESSION_COOKIE_NAME]
    return await this.plansService.CreatePlan(body, token)
  }
  
  @Patch('check')
  async CheckPland(@Body('id') id: number, @Req() req: Request){
    const token = req.cookies[SESSION_COOKIE_NAME]
    if(!token) throw new NotFoundException('сессия не найдена')
    return await this.plansService.CheckPaln(id, token)
  }
}
