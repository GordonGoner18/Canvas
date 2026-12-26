export function formatSesionTime(rawdate: string): string {
    if (rawdate === '') return ""
    const date = new Date(rawdate)
    const day = date.toLocaleDateString().padStart(8, "0")
    const hours = String(date.getHours()).padStart(2, "0")
    const minutes = String(date.getMinutes()).padStart(2, "0")
    return `${day}:${hours}:${minutes}`
}
