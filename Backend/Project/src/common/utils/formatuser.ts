import { NotesEntity } from "../../modules/notes/entities/note.entity.js"
import { PlansEntity } from "../../modules/plans/entities/plan.entity.js"
import { AuthSessionEntity } from "../../modules/users/entities/authsession.entity.js"
import { Users } from "../../modules/users/entities/user.entity.js"
import { FullUser, Notes, Plans, RawUser, sessions } from "../interfaces/interfaces.js"

export function getFullUser(body: RawUser & {token: string}):Omit<FullUser, 'id'>{
    const processpalns:Plans[] = body.plans.map((plan)=>({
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
    const processnote:Notes[] = body.notes.map((note)=>({
        notedate: note.notedate,
        value: {
            title: note.title,
            text: note.text,
            name: note.name,
        },
        id: note.id
    }))
    const processsession: sessions[] = body.sessions.map((session)=>({
        id: session.id,
        active: session.active,
        os: session.os,
        browser: session.browser,
        city: session.city,
        expiresAt: session.expiresAt,
        created_date: session.created_date,
    }))
    const currentsessionId = body.sessions.find((elemet) => elemet.token === body.token)?.id
    const FullUser:Omit<FullUser, 'id'> & {currentsession: number | undefined} = {
        name: body.user.name,
        email: body.user.email,
        regdate: body.user.regdate,
        lastpasswordchange: body.user.lastpasswordchange,
        currentsession: currentsessionId,
        tostepauth: body.user.tostepauth,
        note: processnote,
        plans: processpalns,
        sessions: processsession,
    }
    return FullUser
}

export function getFullUserWithId(body: RawUser & {token: string}):FullUser{
    const processuser = getFullUser(body)
    const FullUser = {
        ...processuser,
        id: body.user.id
    }
    return FullUser
}