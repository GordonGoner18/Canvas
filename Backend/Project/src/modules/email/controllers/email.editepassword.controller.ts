import { Body, Controller, Get, Patch, Post, Req, Res, UseGuards } from '@nestjs/common';
import { UsersEditService } from '../../users/service/users.edite.service.js';
import type {Request, Response} from 'express'
import { EditePasswordService } from '../service/editepassword.service.js';
import { CodeDto } from '../dto/create-email.dto.js';
import { AuthGuard } from '../../../common/guards/auth.guard.js';
import { EDITE_PASSWORD_SESSION_LIMIT, EDITE_PASSWORD_SESSION_NAME, SESSION_COOKIE_NAME } from '../../../common/const/consts.js';
import { SessionService } from '../../users/service/users.cookie.service.js';

@Controller('api/email/editepassword')
export class EditPasswordCodeController {
  constructor(
    private readonly EditePasswordService: EditePasswordService ,
    private readonly usersEditService: UsersEditService,
    private readonly SessionService: SessionService,
  ) {}

  @UseGuards(AuthGuard)
  @Post('checkcode')
  async CheckCode(@Body() body: CodeDto, @Req() req: Request, @Res({passthrough: true}) res: Response){
    const authToken = req.cookies[SESSION_COOKIE_NAME]
    await this.EditePasswordService.checkCode(body, authToken)
    const changepasswordtoken = await this.SessionService.CreateEditePasswordSession(authToken)
    res.cookie(EDITE_PASSWORD_SESSION_NAME,changepasswordtoken,{
        httpOnly: true,
        sameSite: 'lax',
        maxAge: EDITE_PASSWORD_SESSION_LIMIT,
    })
    return { status: true }
  }
  

}