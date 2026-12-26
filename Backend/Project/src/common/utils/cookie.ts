import { InjectRepository } from "@nestjs/typeorm"
import { AuthSessionEntity } from "../../modules/users/entities/authsession.entity.js"
import { Repository } from "typeorm"
import { Injectable, NotFoundException } from "@nestjs/common"

@Injectable()
export class CookieUtils {
    constructor(
        @InjectRepository(AuthSessionEntity) private SessionRepository: Repository<AuthSessionEntity>
    ){}

    private async GetUserId(token: string): Promise<number | null> {
        const [session] = await this.SessionRepository.query<Pick<AuthSessionEntity, 'userId'>[]>(
            'SELECT "userId" FROM "authsession" WHERE token = $1', [token]
        )
        return session?.userId ?? null
    }

    async requireUserId(token: string): Promise<number> {
        const userId = await this.GetUserId(token)
        if (userId === null) throw new NotFoundException('сессия не найдена')
        return userId
    }
}
