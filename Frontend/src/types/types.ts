import type { Notes, Plans, User } from "../interface/interfaces"

export type RegResult = {status: true} | {status: false, reason: string}

export type LoginResult = {status: true, user: User | null} | {status: false, reason: string}

export type AuntificationResult  = {status: true, user: User | null} | {status: false, reason?: string}

export type MakePlanResult = {status: true, plan: Plans}| {status: false, reason?: string}

export type StateForCheckCode = {purpose: 'reg'} | {purpose: ''}

export type PreUser = {email: string, password: string, name: string}

export type MakeNoteResult = {status: true, note: Notes}| {status: false, reason?: string}

export type DeleteResult = {status: true, id: number} | {status: false, reason?: string}

export type UpadateUser = {status: true, user: User | null} | {status: false, reason?: string}

export type EditePasswordType = {status: true} | {status: false, reason?: string}
