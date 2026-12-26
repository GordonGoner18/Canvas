import { Column, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('Users')
export class Users {
    @Column()
    @PrimaryGeneratedColumn()
    id: number;
    @Column({default: ''})
    name: string;
    @Column({default: ''})
    password: string;
    @Column({unique: true})
    email: string;
    @Column({nullable: true})
    regdate: Date;
    @Column({nullable: true})
    lastpasswordchange: Date;
    @Column({default: false})
    tostepauth: boolean;
}



