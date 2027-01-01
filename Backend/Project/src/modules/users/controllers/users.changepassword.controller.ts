import { Body, ConflictException, Controller, Patch, Post, Req, Res, UseGuards } from "@nestjs/common";
import { UsersEditService } from "../service/users.edite.service.js";
import { UsersService } from "../service/users.service.js";
import { SessionService } from "../service/users.cookie.service.js";
import { GetUser } from "../../../common/utils/getuser.js";
import { AuthGuard } from "../../../common/guards/auth.guard.js";
import { PasswordDto } from "../dto/logindto.js";
import type { Request, Response } from 'express';
import { EDITE_PASSWORD_SESSION_LIMIT, EDITE_PASSWORD_SESSION_NAME, SESSION_COOKIE_NAME } from "../../../common/const/consts.js";
import { EditePasswordGuard } from "../../../common/guards/editepassword.guard.js";
import { EditePasswordService } from "../../email/service/editepassword.service.js";


@Controller('api/editepassword')
export class ChangePasswordController {
  constructor
  (
  private readonly usersEditService: UsersEditService,
  private readonly usersService: UsersService,
  private readonly SessionService: SessionService,
  private readonly GetUser: GetUser,
  private readonly EiditePasswordMailService: EditePasswordService,
  ) {}


  
  @UseGuards(AuthGuard)
  @Post('checkpassword')
  async CheckPassword(@Body() body: PasswordDto, @Req() req: Request, @Res({passthrough: true}) res: Response ){
    const token = req.cookies[SESSION_COOKIE_NAME]
    const check = await this.usersService.CheckPassword(body, token)
    if(check[0].tostepauth) {
      await this.EiditePasswordMailService.sendCode(token)
      return {status: '2fa'}
    }
    const changepasswordtoken = await this.SessionService.CreateEditePasswordSession(token)
    res.cookie(EDITE_PASSWORD_SESSION_NAME,changepasswordtoken,{
        httpOnly: true,
        sameSite: 'lax',
        maxAge: EDITE_PASSWORD_SESSION_LIMIT,
    })
    return { status: true }
  }

  @UseGuards(AuthGuard, EditePasswordGuard)
  @Patch()
  async EditePassword(@Body() body: PasswordDto, @Req() req: Request, @Res({passthrough: true}) res: Response){
    const authToken = req.cookies[SESSION_COOKIE_NAME]
    const editeToken = req.cookies[EDITE_PASSWORD_SESSION_NAME]
    await this.usersEditService.UpadePassword(body, authToken)
    await this.SessionService.killEditePasswordSession(editeToken, authToken)
    res.clearCookie(EDITE_PASSWORD_SESSION_NAME)
  }

}

