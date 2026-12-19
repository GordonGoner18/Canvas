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
    };
    checked: boolean;
    checkdate: Date | null;
    id: number;
}

export interface FullUser extends Omit<User, 'password'>{
    note: Notes[] | [];
    plans: Plans[] | [];
}

export interface User{
    id: number;
    name: string;
    email: string;
    regdate: Date;
    password: string;
    lastpasswordchange: null | Date;
}

export interface sessions{
    id: number;
    active: boolean;
    os: string | null
    browser: string | null;
}