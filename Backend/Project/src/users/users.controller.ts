import { Controller, Get, Post, Body, Patch, Param, Delete, ConflictException } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { RegEmailService } from '../email/regemail.service.js';
import { EmailDto } from './dto/finduserbyemail.js';
import { LoginDto } from './dto/logindto.js';

@Controller('api/')
export class UsersController {
  constructor(private readonly usersService: UsersService, private readonly RegEmailService: RegEmailService ) {}

  @Post('reg-check-email')
  async CreateUser(@Body() body: EmailDto){
    await this.RegEmailService.SendEmailForReg({email: body.email, purpose: body.purpose})
  }

  @Post('login')
  async Login(@Body() body: LoginDto){
    return await this.usersService.GetUser(body)
  }
}
