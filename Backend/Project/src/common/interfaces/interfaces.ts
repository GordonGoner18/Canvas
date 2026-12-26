import type { NotesEntity } from '../../modules/notes/entities/note.entity.js';
import type { PlansEntity } from '../../modules/plans/entities/plan.entity.js';
import type { AuthSessionEntity } from '../../modules/users/entities/authsession.entity.js';
import type { Users } from '../../modules/users/entities/user.entity.js';

export interface Notes extends Pick<NotesEntity, 'id' | 'notedate'> {
    value: Pick<NotesEntity, 'title' | 'text' | 'name'>;
}

export interface Plans extends Pick<PlansEntity, 'id' | 'plandate' | 'until' | 'checked'> {
    value: Pick<PlansEntity, 'title' | 'text'>;
    checkdate: PlansEntity['checkdate'] | null;
}

export interface User extends Pick<Users, 'id' | 'name' | 'email' | 'regdate' | 'password' | 'tostepauth' | 'lastpasswordchange'> {
    currentsession: number | undefined
}

export interface FullUser extends Omit<User, 'password'> {
    note: Notes[];
    plans: Plans[];
    sessions: sessions[];
}

export interface sessions extends Pick<AuthSessionEntity, 'id' | 'active' | 'expiresAt' | 'created_date'> {
    os: AuthSessionEntity['os'] | null;
    browser: AuthSessionEntity['browser'] | null;
    city: AuthSessionEntity['city'] | null;
}

export interface RawUser {
    user: Users,
    notes: NotesEntity[];
    plans: PlansEntity[];
    sessions: AuthSessionEntity[];
}