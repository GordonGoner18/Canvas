import type { Plans, User } from "../interface/interfaces";

export function UpadatePalnCheck(setUser:(value: User | null) => void, user: User, plan: Plans, index: number){
    const plansarr: Plans[] = [...user.plans]
    plansarr[index] = plan
    if(index >= 0)
    setUser({
        ...user,
        plans: plansarr
    })
}