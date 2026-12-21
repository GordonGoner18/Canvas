export type ApiResult<
    Success extends object = Record<never, never>,
    Failure extends { reason?: string } = { reason?: string },
> =
    | ({ status: true } & Success)
    | ({ status: false } & Failure)
