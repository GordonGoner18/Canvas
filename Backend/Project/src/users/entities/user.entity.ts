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
    @Column({nullable: true})
    lastpasswordchange: Date;
}



