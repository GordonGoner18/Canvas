import type { Plans } from "../interface/interfaces"

export function formatPlanTime({ checkdate, until }: Pick<Plans, "checkdate" | "until">): string {
    const timestamp = checkdate ?? until
    if (!timestamp) return ""

    const date = new Date(timestamp)
    const day = date.toLocaleDateString().padStart(8, "0")
    const hours = String(date.getHours()).padStart(2, "0")
    const minutes = String(date.getMinutes()).padStart(2, "0")
    const label = checkdate ? "выполнен" : "до"
    return `${label}${day}:${hours}:${minutes}`
}
