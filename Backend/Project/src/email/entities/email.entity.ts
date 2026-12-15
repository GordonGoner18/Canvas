import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../../users/entities/user.entity.js";

@Entity('EmailEntetyForReg')
export class EmailEntetyForReg{
    @PrimaryGeneratedColumn()
    id: number;
    @Column({default: ''})
    code: string;
    @Column({unique: true})
    email: string;
    @Column()
    expiresAt: Date;
}

@Entity('CodeEdite')
export class EditeCodeEntity{
    @PrimaryGeneratedColumn()
    id: number;
    @Column({default: ''})
    code: string;
    @ManyToOne(()=>Users, (user)=>user.id)
    @JoinColumn({
        name: "userId",
        referencedColumnName: 'id'
    })
    user!: Users;
    @Column()
    expiresAt: Date;
}