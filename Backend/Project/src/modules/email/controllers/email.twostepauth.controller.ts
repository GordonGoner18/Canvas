import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { TwoStepAuthService } from '../service/twostepauth.service.js';
import { EmailCodeDto, EmailDto } from '../dto/create-email.dto.js';
import { GetUser } from '../../../common/utils/getuser.js';
import type { Request, Response } from 'express';
import { SessionService } from '../../users/service/users.cookie.service.js';
import { SESSION_COOKIE_NAME, SESSION_LIMIT_MS } from '../../../common/const/consts.js';
import { FullUser, RawUser } from '../../../common/interfaces/interfaces.js';
import { formatUser } from '../../../common/utils/formatuser.js';

@Controller('api/email/twostepauth')
export class TwoStepAuthController {
  constructor(
    private readonly twoStepAuthService: TwoStepAuthService,
    private readonly GetUser: GetUser,
    private readonly SessionService: SessionService,
  ) {}

  @Post('sendcode')
  async sendCode(@Body() body: EmailDto){
    await this.twoStepAuthService.sendCode(body)
  }

  @Post('checkcode')
  async checkCode(@Body() body: EmailCodeDto, @Res({passthrough: true}) res: Response, @Req() req: Request){
    const userId = await this.twoStepAuthService.checkCode(body)
    const userAgent = req.get('user-agent') ?? ''
    const rawUser:RawUser = await this.GetUser.getRawAllById(userId)
    const ip = req.ip ?? ''
    const newSession = await this.SessionService.CreateAuthSession(userId, userAgent, ip)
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

}