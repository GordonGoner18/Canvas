export function formatNoteTime(datefrom: Date){
    const date = new Date(datefrom)
    const day = date.toLocaleDateString().padStart(8, "0")
    const hours = String(date.getHours()).padStart(2, "0")
    const minutes = String(date.getMinutes()).padStart(2, "0")
    return `${day}:${hours}:${minutes}`
}