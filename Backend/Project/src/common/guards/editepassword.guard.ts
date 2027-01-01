import { BadRequestException, CanActivate, ConflictException, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { SessionService } from "../../modules/users/service/users.cookie.service.js";
import { EDITE_PASSWORD_SESSION_NAME, SESSION_COOKIE_NAME } from "../const/consts.js";

@Injectable()
export class EditePasswordGuard implements CanActivate{
    constructor(private readonly SessionService: SessionService){}
    async canActivate(context: ExecutionContext):Promise<boolean>{
        const request = context.switchToHttp().getRequest();
        const editeToken = request.cookies[EDITE_PASSWORD_SESSION_NAME]
        const authToken = request.cookies[SESSION_COOKIE_NAME]
        if(!editeToken || !authToken) throw new UnauthorizedException()
        else{
            const session = await this.SessionService.FindEditePasswordSession(editeToken)
            if(session.authToken !== authToken) throw new BadRequestException('токены не совпадают')
            if(new Date(session.expiresAt).getTime() <= Date.now()) {
                await this.SessionService.killEditePasswordSession(editeToken, authToken)
                throw new BadRequestException('сессия просрочена')
            }
        }
        return true
    }

}