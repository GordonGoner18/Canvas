import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "./user.entity.js";
import { AuthSessionEntity } from "./authsession.entity.js";

@Entity('edite_password_session')
export class EditePasswordSessionEntity {
    @PrimaryGeneratedColumn()
    id: number;
    @ManyToOne(()=>Users,(user)=>user.id)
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
    @ManyToOne(()=>AuthSessionEntity,(session)=>session.token)
    @JoinColumn({
        name: 'authToken',
        referencedColumnName: 'token'
    })
    authToken: string
    @Column()
    created_date: Date;
}
