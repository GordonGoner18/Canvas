import { Body, Controller, Patch, Req, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../../../common/guards/auth.guard.js";
import { CodeDto } from "../dto/create-email.dto.js";
import type { Request } from "express";
import { CheckEmailService } from "../service/check-email.service.js";
import { SESSION_COOKIE_NAME } from "../../../common/const/consts.js";
import { UsersEditService } from "../../users/service/users.edite.service.js";

@Controller('api/email/checkemail')
export class CheckEmailController {
    constructor (
        private readonly CheckEmailService: CheckEmailService,
        private readonly EditeUserService: UsersEditService,
    ){}

    @UseGuards(AuthGuard)
    @Patch('checkcode')
    async CheckCode(@Body() body: CodeDto,@Req() req: Request){
        const authtoken = req.cookies[SESSION_COOKIE_NAME]
        const updatedeamil = await this.CheckEmailService.CheckCode(body, authtoken)
        const updateduser = await this.EditeUserService.EditeEmial(updatedeamil, authtoken)
        return updateduser
    }
}