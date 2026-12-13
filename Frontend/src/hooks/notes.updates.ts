import type { Notes, User } from "../interface/interfaces";

export function UpadateNotes(setUser:(value: User | null) => void, user: User, note: Notes, index: number){
    const notearr: Notes[] = [...user.note]
    notearr[index] = note
    if(index >= 0)
    setUser({
        ...user,
        note: notearr
    })
}