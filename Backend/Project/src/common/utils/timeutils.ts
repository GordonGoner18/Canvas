export function formatRemainingTime(ms: number){
    const diffrens = new Date(ms).getTime() - new Date().getTime()
    const minute = Math.trunc((diffrens / 1000) / 60)
    const seconds = String(Math.ceil((diffrens / 1000) % 60)).padStart(2, '0')
    return `${minute}:${seconds}`
}