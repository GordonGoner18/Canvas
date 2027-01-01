import { Body, Controller, Patch, Req, UseGuards } from "@nestjs/common"
import { AuthGuard } from "../../../common/guards/auth.guard.js"
import { EditeEmailService } from "../../email/service/editeeamil.service.js"
import { UsersEditService } from "../service/users.edite.service.js"
import { EmailDto } from "../dto/finduserbyemail.js"
import { CookieUtils } from "../../../common/utils/cookie.js"
import type { Request } from 'express';
import { SESSION_COOKIE_NAME } from "../../../common/const/consts.js"
import { GetUser } from "../../../common/utils/getuser.js"
import { CheckEmailService } from "../../email/service/check-email.service.js"


@Controller('api/editeemail')
export class ChangeEmailController {
  constructor
  (
    private readonly EiditeEmailService: EditeEmailService,
    private readonly EditeService: UsersEditService,
    private readonly cookieUtils: CookieUtils,
    private readonly getUser: GetUser,
    private readonly CheckEmailService: CheckEmailService,

  ) {}

  @UseGuards(AuthGuard)
  @Patch()
  async EditeEmail(@Body() body: EmailDto,@Req() req: Request){
    const authtoken = req.cookies[SESSION_COOKIE_NAME]
    const userId = await this.cookieUtils.requireUserId(authtoken)
    const user = await this.getUser.getRawAllById(userId)
    if(user.user.tostepauth){
        await this.EiditeEmailService.sendCode(authtoken, body.email)
        return {status: '2fa'} 
    }
    await this.CheckEmailService.SendCode(body.email, authtoken)
    return { status: 'checkemail' }
  }

}

