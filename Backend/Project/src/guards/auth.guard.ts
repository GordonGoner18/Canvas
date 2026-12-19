import { BadRequestException, CanActivate, ConflictException, ExecutionContext, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { SessionService } from "../users/service/users.cookie.service.js";
import { SESSION_COOKIE_NAME } from "../const/consts.js";

@Injectable()
export class AuthGuard implements CanActivate{
    constructor(private readonly SessionService: SessionService){}
    async canActivate(context: ExecutionContext):Promise<boolean>{
        const request = context.switchToHttp().getRequest();
        const token = request.cookies[SESSION_COOKIE_NAME]
        if(!token) 
            throw new UnauthorizedException()
        else{
            const session = await this.SessionService.FindSession(token)
            if(session === false) throw new NotFoundException()
            else if(new Date(session[0].expiresAt).getTime() <= Date.now()) {
                await this.SessionService.Exite(token)
                throw new BadRequestException('сессия просрочена')
            }
            else if(!session[0].active) throw new ConflictException('сессия не активна')
        }
        return true
    }

}