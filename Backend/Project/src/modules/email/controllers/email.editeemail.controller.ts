import { AuthGuard } from "../../../common/guards/auth.guard.js";
import { Body, Controller, Patch, Req, UseGuards } from "@nestjs/common";
import { EditeEmailService } from "../service/editeeamil.service.js";
import { CodeDto } from "../dto/create-email.dto.js";
import type { Request } from "express";
import { SESSION_COOKIE_NAME } from "../../../common/const/consts.js";
import { UsersEditService } from "../../users/service/users.edite.service.js";
import { CheckEmailService } from "../service/check-email.service.js";

@Controller('api/email/editeemail')
export class EditeEmailController{
    constructor(
        private readonly EditeEmailService: EditeEmailService,
        private readonly CheckEmailServive: CheckEmailService,
    ){}

    @UseGuards(AuthGuard)
    @Patch('checkcode')
    async CheckCode(@Body() body: CodeDto,@Req() req: Request){
        const authtoken = req.cookies[SESSION_COOKIE_NAME]
        const newemail = await this.EditeEmailService.checkCode(body, authtoken)
        await this.CheckEmailServive.SendCode(newemail, authtoken)
    }


}