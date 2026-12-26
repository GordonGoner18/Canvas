import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Res, BadRequestException } from '@nestjs/common';
import { RegEmailService } from '../service/regemail.service.js';
import { CheckCodeDtoForReg } from '../dto/create-email.dto.js';
import { UsersService } from '../../users/service/users.service.js';
import { AuthGuard } from '../../../common/guards/auth.guard.js';
import type { Request, Response } from 'express';


@Controller('api/email/reg')
export class EmailController {
  constructor(
    private readonly RegEmailService: RegEmailService,
    private readonly UsersService: UsersService,
  ) {}
  
  @Post('checkcode')
  async CheckCode(@Body() body: CheckCodeDtoForReg){
    await this.RegEmailService.CheckCodeForReg(body)
    await this.UsersService.CreateUser({email: body.email, password: body.password, name: body.name})
    await this.RegEmailService.SendEmail({email: body.email, message: 'Приятного использования canvas', subject: 'Добро пожаловать в canvas'})
  }

  

}

