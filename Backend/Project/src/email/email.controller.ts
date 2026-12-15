import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Res, BadRequestException } from '@nestjs/common';
import { RegEmailService } from './service/regemail.service.js';
import { CheckCodeDtoForReg, CheckcodeForEditeDto } from './dto/create-email.dto.js';
import { UsersService } from '../users/service/users.service.js';
import { AuthGuard } from '../guards/auth.guard.js';
import type { Request, Response } from 'express';
import { EmailEditeService } from './service/email.edite.service.js';
import { EDITE_SESSION_LIMIT_MS, EDITE_SESSION_NAME, SESSION_COOKIE_NAME } from '../const/consts.js';
import { PasswordDto } from '../users/dto/logindto.js';

@Controller('api/email')
export class EmailController {
  constructor(
    private readonly RegEmailService: RegEmailService,
    private readonly UsersService: UsersService,
    private readonly EmailEditeService: EmailEditeService,
  ) {}
  
  @Post('checkcodeforreg')
  async CheckCode(@Body() body: CheckCodeDtoForReg){
    await this.RegEmailService.CheckCodeForReg(body)
    await this.UsersService.CreateUser({email: body.email, password: body.password, name: body.name})
    await this.RegEmailService.SendEmail({email: body.email, massege: 'Приятного использования canvas', header: 'Добро пожаловать в canvas'})
  }

  @UseGuards(AuthGuard)
  @Post('sendcodeforedite')
  async SendCode(@Body() body: PasswordDto,@Req() req: Request){
    const token = req.cookies[SESSION_COOKIE_NAME]
    const checkpassword = await this.UsersService.CheckPassword(body,token)
    if(checkpassword){
      await this.EmailEditeService.SendEmailForEdite(token)
    }else throw new BadRequestException('произошла ошибка попробуйте позже')
  }
  @UseGuards(AuthGuard)
  @Post('checkcodeforedite')
  async CheckCodeForEdite(@Body() body: CheckcodeForEditeDto, @Res({passthrough: true}) res: Response, @Req() req: Request){
    const token = req.cookies[SESSION_COOKIE_NAME]
    const newtoken = await this.EmailEditeService.CheckCodeForEdite(body,token)
    res.cookie(EDITE_SESSION_NAME,newtoken,{
      httpOnly: true,
      sameSite: 'lax',
      maxAge: EDITE_SESSION_LIMIT_MS,
    })
  }
  
  @UseGuards(AuthGuard)
  @Get('deleditesession')
  async DelSession(@Res({passthrough: true}) res: Response, @Req() req: Request){
    const authtoken = req.cookies[SESSION_COOKIE_NAME]
    const sessiontoken = req.cookies[EDITE_SESSION_NAME]
    const delreq = await this.EmailEditeService.DelSession(authtoken, sessiontoken)
    if(delreq)
    res.clearCookie(EDITE_SESSION_NAME)
    else throw new BadRequestException('произошла ошибка попробуте позже')
  }

}

