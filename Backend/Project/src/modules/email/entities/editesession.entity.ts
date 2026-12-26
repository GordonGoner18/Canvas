import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../../users/entities/user.entity.js";

@Entity('EditeSessionEntity')
export class EditeSessionEntety{
    @PrimaryGeneratedColumn()
    id: number;
    @ManyToOne(()=>Users, (user)=>user.id)  
    @JoinColumn({
        name: "userId",
        referencedColumnName: 'id'
    })
    user!: Users;
    @Column()
    token: string;
    @Column()
    expiresAt: Date;
}