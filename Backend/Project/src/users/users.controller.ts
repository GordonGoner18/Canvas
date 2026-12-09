import { Controller, Get, Post, Body, Patch, Param, Delete, ConflictException, UseGuards, Req, Res, BadRequestException } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { RegEmailService } from '../email/regemail.service.js';
import { EmailDto } from './dto/finduserbyemail.js';
import { LoginDto } from './dto/logindto.js';
import { CreateNoteDto, CreatePlanDto } from './dto/create-note-and-plans-dto.js';
import { AuthGuard } from './users.guard.js';
import type { Request, Response } from 'express';
import { SessionService } from './users.cookie.service.js';
import { SESSION_COOKIE_NAME, SESSION_LIMIT_MS } from '../const/consts.js';
import { FullUser } from '../interfaces/interfaces.js';
import { DelAllSessionDto } from './dto/cookie.dto.js';


@Controller('api/')
export class UsersController {
  constructor(private readonly usersService: UsersService, private readonly RegEmailService: RegEmailService, private readonly SessionService: SessionService ) {}
  

  @Post('reg-check-email')
  async CreateUser(@Body() body: EmailDto){
    await this.RegEmailService.SendEmailForReg({email: body.email, purpose: body.purpose})
  }

  @Post('login')
  async Login(@Body() body: LoginDto, @Res({passthrough: true}) res: Response){
    const user = await this.usersService.GetUser(body)
    if(user.id){
      const token = await this.SessionService.CreateSession(user.id)
      res.cookie(SESSION_COOKIE_NAME, token,{
        httpOnly: true,
        sameSite: 'lax',
        maxAge: SESSION_LIMIT_MS,
      })
      const FullUser:FullUser = {
        name: user.name,
        email: user.email,
        regdate: user.regdate,
        note: user.note,
        plans: user.plans
      }
      return FullUser
    }else{
      throw new BadRequestException('произошла ошибка, попробуйте позже')
    }
  }
  
  @UseGuards(AuthGuard)
  @Get('logout')
  async LogOut(@Req() req: Request, @Res({passthrough: true}) res: Response){
    res.cookie(SESSION_COOKIE_NAME, '',{
      httpOnly: true,
      sameSite: 'lax',
    })
    return await this.SessionService.DelSession(req.cookies[SESSION_COOKIE_NAME])
  }

  @UseGuards(AuthGuard)
  @Post('delsession')
  async DelSession(@Body() token: string, @Req() req: Request, @Res() res: Response){
    if(token === req.cookies[SESSION_COOKIE_NAME]){
      res.cookie(SESSION_COOKIE_NAME, '',{
        httpOnly: true,
        sameSite: 'lax',
      })
    }
    return await this.SessionService.DelSession(token)
  }
  
  @UseGuards(AuthGuard)
  @Post('finishallsession')
  async FinishAllSession(body: DelAllSessionDto,@Res() res: Response){
    res.cookie(SESSION_COOKIE_NAME, '',{
      httpOnly: true,
      sameSite: 'lax',
    })
    return await this.SessionService.DelAllSession(body)
  }
  

  @Post('createnote')
  async CreateNote(@Body() body: CreateNoteDto){
    return await this.usersService.CreateNote(body)
  }

  @Post('createplan')
  async CreatePlan(@Body() body: CreatePlanDto){
    return await this.usersService.CreatePlan(body)
  }
  @UseGuards(AuthGuard)
  @Get('autification')
  async Antification(@Req() req: Request){
    const session = await this.SessionService.FindSession(req.cookies[SESSION_COOKIE_NAME])
    return await this.usersService.GetUsesById(session)
  }

}
