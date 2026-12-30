import { UsersEditService } from '../users.edite.service.js';
import { Controller, Get, Post, Body, Patch, UseGuards, Req, Res, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users.service.js';
import { LoginDto, PasswordDto } from '../../dto/logindto.js';
import { AuthGuard } from '../../../../common/guards/auth.guard.js';
import type { Request, Response } from 'express';
import { SessionService } from '../users.cookie.service.js';
import { SESSION_COOKIE_NAME, SESSION_LIMIT_MS } from '../../../../common/const/consts.js';
import { FullUser, RawUser } from '../../../../common/interfaces/interfaces.js';
import { GetUser } from '../../../../common/utils/getuser.js';
import { formatUser } from '../../../../common/utils/formatuser.js';


@Controller('api/')
export class UsersController {
  constructor
  (
  private readonly usersEditService: UsersEditService,
  private readonly usersService: UsersService,
  private readonly SessionService: SessionService,
  private readonly GetUser: GetUser,
  ) {}
  
  @Post('login')
  async Login(@Body() body: LoginDto, @Res({passthrough: true}) res: Response, @Req() req: Request){
    const user = await this.usersService.login(body)
    if(user.tostepauth) return {status: '2fa'}
    const userAgent = req.get('user-agent') ?? ''
    const ip = req.ip ?? ''
    const newSession = await this.SessionService.CreateAuthSession(user.id, userAgent, ip)
    const rawUser:RawUser = await this.GetUser.getRawAllById(user.id)
    const processUser = formatUser({...rawUser}, newSession.token)
    res.cookie(SESSION_COOKIE_NAME, newSession.token,{
      httpOnly: true,
      sameSite: 'lax',
      maxAge: SESSION_LIMIT_MS,
    })
    const FullUser:Omit<FullUser, 'id'> & {currentsession: number | undefined} = {
      ...processUser
    }
    return FullUser
  }

  @UseGuards(AuthGuard)
  @Get('logout')
  async LogOut(@Req() req: Request, @Res({passthrough: true}) res: Response){
    const token = req.cookies[SESSION_COOKIE_NAME]
    res.clearCookie(SESSION_COOKIE_NAME)
    return await this.SessionService.ExiteAuth(token)
  }

  @UseGuards(AuthGuard)
  @Get('delsession')
  async DelSession(@Req() req: Request, @Res() res: Response){
    const token = req.cookies[SESSION_COOKIE_NAME]
    res.clearCookie(SESSION_COOKIE_NAME)
    await this.SessionService.ExiteAuth(token)
  }
  
  @UseGuards(AuthGuard)
  @Post('finishallsession')
  async FinishAllSession(@Req() req: Request,@Res({passthrough: true}) res: Response){
    const token = req.cookies[SESSION_COOKIE_NAME]
    res.cookie(SESSION_COOKIE_NAME, '',{
      httpOnly: true,
      sameSite: 'lax',
    })
    return await this.SessionService.ExiteFormAllAuth(token)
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
