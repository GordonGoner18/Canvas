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

export interface FullUser{
    id?: number;
    name: string;
    email: string;
    regdate: Date;
    note: Notes[] | [];
    plans: Plans[] | [];
}

export interface User{
    id: number;
    name: string;
    email: string;
    regdate: Date;
    password: string;
}
