import type { User } from "../../interface/interfaces"
import type { ApiResult } from "../../types/types"

// Сейчас не вызывается во фронтенде.
export async function requestEditName(_name: string):Promise<ApiResult<{ user: User | null }>>{
    return { status: false, reason: 'Сервер пока не поддерживает изменение имени.' }
}
