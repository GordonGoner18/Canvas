import { Column, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User} from "../../interfaces/interfaces.js";

@Entity('Users')
export class Users implements User {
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
}

@Entity('Notes')
export class NotesEntity{
    @Column()
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    title: string;
    @Column()
    text: string;
    @Column()
    notedate: Date;
    @OneToMany(()=> Users, (user)=>user.id)
    @JoinColumn({
        name: 'userId',
        referencedColumnName: 'id',
    })
    user!: Users
}

@Entity('Plans')
export class PlansEntity{
    @Column()
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    title: string;
    @Column()
    text: string;
    @Column()
    plandate: Date;
    @Column()
    checked: boolean;
    @Column()
    checkdate: Date;
    @Column()
    until: Date;
    @OneToMany(()=> Users, (user)=>user.id)
    @JoinColumn({
        name: 'userId',
        referencedColumnName: 'id',
    })
    user!: Users
}

