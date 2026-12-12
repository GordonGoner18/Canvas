import type { Plans, User } from "../interface/interfaces";

export function UpadatePalnCheck(setUser:(value: User | null) => void, user: User, plan: Plans, index: number){
    setUser({
        ...user,
        plans: [user.plans[index] = plan,...user.plans]
    })
}