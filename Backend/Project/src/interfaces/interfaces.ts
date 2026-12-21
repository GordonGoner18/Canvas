import type { NotesEntity } from '../notes/entities/note.entity.js';
import type { PlansEntity } from '../plans/entities/plan.entity.js';
import type { SessionEntity } from '../users/entities/cookie.entity.js';
import type { Users } from '../users/entities/user.entity.js';

export interface Notes extends Pick<NotesEntity, 'id' | 'notedate'> {
    value: Pick<NotesEntity, 'title' | 'text' | 'name'>;
}

export interface Plans extends Pick<PlansEntity, 'id' | 'plandate' | 'until' | 'checked'> {
    value: Pick<PlansEntity, 'title' | 'text'>;
    checkdate: PlansEntity['checkdate'] | null;
}

export interface User extends Pick<Users, 'id' | 'name' | 'email' | 'regdate' | 'password' | 'tostepauth'> {
    lastpasswordchange: Users['lastpasswordchange'] | null;
}

export interface FullUser extends Omit<User, 'password'> {
    note: Notes[];
    plans: Plans[];
    sessions: sessions[];
}

export interface sessions extends Pick<SessionEntity, 'id' | 'active' | 'expiresAt' | 'created_date'> {
    os: SessionEntity['os'] | null;
    browser: SessionEntity['browser'] | null;
    city: SessionEntity['city'] | null;
}

