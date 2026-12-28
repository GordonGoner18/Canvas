import { Column, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "./user.entity.js";

@Entity('authsession')
export class AuthSessionEntity{
    @PrimaryGeneratedColumn()
    id: number;
    @OneToMany(()=>Users,(user)=>user.id)
    @JoinColumn({
        name: 'userId',
        referencedColumnName: 'id',
    })
    @Column()
    userId: number;
    @Column()
    expiresAt: Date;
    @Column({ unique: true })
    token: string;
    @Column({nullable: true})
    os: string;
    @Column({default: true})
    active: boolean;
    @Column({nullable: true})
    browser: string;
    @Column({nullable: true})
    city: string;
    @Column()
    created_date: Date;
}
