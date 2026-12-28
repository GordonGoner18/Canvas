import { FullUser, Notes, Plans, RawUser, sessions } from "../interfaces/interfaces.js"

export function formatUser(body: RawUser, token: string):Omit<FullUser, 'id'>{
    const formattedPlans:Plans[] = body.plans.map((plan)=>({
        plandate: plan.plandate,
        until: plan.until, 
        value: {
            title: plan.title,
            text: plan.text,    
        },
        checked: plan.checked,
        checkdate: plan.checkdate,
        id: plan.id,
    }))
    const formattedNotes:Notes[] = body.notes.map((note)=>({
        notedate: note.notedate,
        value: {
            title: note.title,
            text: note.text,
            name: note.name,
        },
        id: note.id
    }))
    const formattedSessions: sessions[] = body.sessions.map((session)=>({
        id: session.id,
        active: session.active,
        os: session.os,
        browser: session.browser,
        city: session.city,
        expiresAt: session.expiresAt,
        created_date: session.created_date,
    }))
    const currentSessionId = body.sessions.find((session) => session.token === token)?.id
    const formattedUser:Omit<FullUser, 'id'> & {currentsession: number | undefined} = {
        name: body.user.name,
        email: body.user.email,
        regdate: body.user.regdate,
        lastpasswordchange: body.user.lastpasswordchange,
        currentsession: currentSessionId,
        tostepauth: body.user.tostepauth,
        note: formattedNotes,
        plans: formattedPlans,
        sessions: formattedSessions,
    }
    return formattedUser
}

export function formatUserWithId(body: RawUser, token: string):FullUser{
    const userWithoutId = formatUser(body,token)
    const formattedUser = {
        ...userWithoutId,
        id: body.user.id
    }
    return formattedUser
}