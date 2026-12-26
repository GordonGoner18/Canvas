import { UsersEditService } from './service/users.edite.service.js';
import { Controller, Get, Post, Body, Patch, Param, Delete, ConflictException, UseGuards, Req, Res, BadRequestException } from '@nestjs/common';
import { UsersService } from './service/users.service.js';
import { RegEmailService } from '../email/service/regemail.service.js';
import { EmailDto } from './dto/finduserbyemail.js';
import { LoginDto, PasswordDto } from './dto/logindto.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import type { Request, Response } from 'express';
import { SessionService } from './service/users.cookie.service.js';
import { SESSION_COOKIE_NAME, SESSION_LIMIT_MS } from '../../common/const/consts.js';
import { FullUser } from '../../common/interfaces/interfaces.js';


@Controller('api/')
export class UsersController {
  constructor
  (
  private readonly usersEditService: UsersEditService,
  private readonly usersService: UsersService,
  private readonly RegEmailService: RegEmailService,
  private readonly SessionService: SessionService ) {}
  

  @Post('reg-check-email')
  async CreateUser(@Body() body: EmailDto){
    await this.RegEmailService.SendEmailForReg({email: body.email})
  }

  @Post('login')
  async Login(@Body() body: LoginDto, @Res({passthrough: true}) res: Response, @Req() req: Request){
    const userAgent = req.get('user-agent') ?? ''
    const ip = req.ip ?? ''
    const userold = await this.usersService.login(body, '')
    if(userold.id){
      const token = await this.SessionService.CreateSession(userold.id, userAgent, ip)
      const user = await this.usersService.login(body, token)
      res.cookie(SESSION_COOKIE_NAME, token,{
        httpOnly: true,
        sameSite: 'lax',
        maxAge: SESSION_LIMIT_MS,
      })
      const FullUser:Omit<FullUser, 'id'> & {currentsession: number | undefined} = {
        name: user.name,
        email: user.email,
        regdate: user.regdate,
        note: user.note,
        plans: user.plans,
        sessions: user.sessions,
        lastpasswordchange: user.lastpasswordchange,
        currentsession: user.currentsession,
        tostepauth: user.tostepauth,
      }
      return FullUser
    }else{
      throw new BadRequestException('произошла ошибка, попробуйте позже')
    }
  }
  @UseGuards(AuthGuard)
  @Get('logout')
  async LogOut(@Req() req: Request, @Res({passthrough: true}) res: Response){
    const token = req.cookies[SESSION_COOKIE_NAME]
    res.clearCookie(SESSION_COOKIE_NAME)
    return await this.SessionService.Exite(token)
  }

  @UseGuards(AuthGuard)
  @Get('delsession')
  async DelSession(@Req() req: Request, @Res() res: Response){
    const token = req.cookies[SESSION_COOKIE_NAME]
    res.clearCookie(SESSION_COOKIE_NAME)
    await this.SessionService.Exite(token)
  }
  
  @UseGuards(AuthGuard)
  @Post('finishallsession')
  async FinishAllSession(@Req() req: Request,@Res({passthrough: true}) res: Response){
    const token = req.cookies[SESSION_COOKIE_NAME]
    res.cookie(SESSION_COOKIE_NAME, '',{
      httpOnly: true,
      sameSite: 'lax',
    })
    return await this.SessionService.ExiteFormAll(token)
  }
  
  @UseGuards(AuthGuard)
  @Get('autification')
  async Antification(@Req() req: Request){
    const token = req.cookies[SESSION_COOKIE_NAME]
    const user = await this.usersService.Authentication(token)
    return user
  }

  @UseGuards(AuthGuard)
  @Patch('updatepassword')
  async UpdatePassword(@Body() body: PasswordDto, @Req() req: Request){
    const token = req.cookies[SESSION_COOKIE_NAME]
    await this.usersEditService.UpadePassword(body, token)
  }

}
