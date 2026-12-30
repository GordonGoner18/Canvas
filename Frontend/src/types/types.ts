import type { User } from "../interface/interfaces"

export type ApiResult<
    Success extends object = Record<never, never>,
    Failure extends { reason: string } = { reason: string },
    > =
    | ({ status: true } & Success)
    | ({ status: false } & Failure)

export type AuthFlowResult =
    | { status: true, user: User }
    | { status: '2fa' }
    | { status: false, reason?: string }

export type CheckPasswordResult =
    | { status: true }
    | { status: '2fa' }
    | { status: false, reason?: string }
