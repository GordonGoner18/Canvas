    export interface User{
        name: string;
        email: string;
        regdate: Date;
    }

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

