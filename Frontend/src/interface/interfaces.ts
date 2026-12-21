export interface CheckCodeForReg{
    code: string;
    purpose: string;
    email: string;
    password: string;
    name: string;
    setPreuser: ({email, name, password}:preUser) => void
}

export interface preUser {
    email: string;
    name: string;
    password: string;
}

export interface SuccesMessage{
    forthat: string;
    to: string;
}

export interface Notes{
    notedate: Date;
    value: {
        title: string;
        text: string;
        name: string;
    }
    id: number
}

export interface Plans {
    plandate: Date;
    until: Date;    
    value: {
        title: string;
        text: string;
    }
    checked: boolean;
    checkdate: Date | null;
    id: number;
}

export interface User{
    name: string;
    email: string;
    regdate: Date;
    lastpasswordchange: null | string;
    tostepauth: boolean;
    note: Notes[] | [];
    plans: Plans[] | [];
    sessions: sessions[] | [];
    currentsession: number;
}

export interface sessions{
    id: number;
    active: boolean;
    os: string | null
    browser: string | null;
    city: string | null;
    created_date: string;
    expiresAt: string;
}

export interface PlanFroSend{
    value: {
        title: string;
        text: string;
    }
    until: Date | null;    
}
