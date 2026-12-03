import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RegEmailService } from './regemail.service.js';
import { CheckCodeDtoForReg } from './dto/create-email.dto.js';
import { UsersService } from '../users/users.service.js';

@Controller('api/')
export class EmailController {
  constructor(private readonly RegEmailService: RegEmailService, private readonly UsersService: UsersService) {}
  
  @Post('checkcodeforreg')
  async CheckCode(@Body() body: CheckCodeDtoForReg){
    const checkcode = await this.RegEmailService.CheckCodeForReg(body)
    if(checkcode === 'reg'){
      await this.UsersService.CreateUser({email: body.email, password: body.password, name: body.name})
      await this.RegEmailService.SendEmail({email: body.email, massege: 'Приятного использования canvas', header: 'Добро пожаловать в canvas'})
    }
  }

}
