import type { ApiResult } from "../../types/types"

// В текущем API есть только обновление пароля, без подтверждения старого.
export async function requestStartPasswordChange(_password: string): Promise<ApiResult> {
    return { status: false, reason: 'Подтверждение текущего пароля пока недоступно.' }
}
