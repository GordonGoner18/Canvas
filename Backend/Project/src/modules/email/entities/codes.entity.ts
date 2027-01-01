import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../../users/entities/user.entity.js";
import { AuthSessionEntity } from "../../users/entities/authsession.entity.js";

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

@Entity('code_switch_twostepauth')
export class codeEntitySwithTwoStepAuth{
    @PrimaryGeneratedColumn()
    id: number;
    @Column({default: ''})
    code: string;
    @ManyToOne(()=>Users, (user)=>user.id)
    @JoinColumn({
        name: "userId",
        referencedColumnName: 'id'
    })
    private user!: Users;
    @ManyToOne(()=>AuthSessionEntity, (session)=>session.token)
    @JoinColumn({
        name: "auth_token",
        referencedColumnName: 'token',
    })
    session!: AuthSessionEntity
    @Column()
    expiresAt: Date;
}

@Entity('code_twostepauth')
export class codeEntityTwoStepAuth{
    @PrimaryGeneratedColumn()
    id: number;
    @Column({default: ''})
    code: string;
    @ManyToOne(()=>Users, (user)=>user.id)
    @JoinColumn({
        name: "userId",
        referencedColumnName: 'id'
    })
    private user!: Users;
    @Column()
    expiresAt: Date;
    @Column()
    email: string;
}

@Entity('code_edite_password')
export class codeEntityEditePassword {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({default: ''})
    code: string;
    @ManyToOne(()=>Users, (user)=>user.id)
    @JoinColumn({
        name: "userId",
        referencedColumnName: 'id'
    })
    private user!: Users;
    @Column()
    expiresAt: Date;
}

@Entity('code_edite_email')
export class codeEntityEditeEmail {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({default: ''})
    code: string;
    @ManyToOne(()=>Users, (user)=>user.id)
    @JoinColumn({
        name: "userId",
        referencedColumnName: 'id'
    })
    private user!: Users;
    @Column()
    expiresAt: Date;
    @Column()
    email: string;
}

@Entity('code_check_email')
export class codeEntityCheckEmail{
    @PrimaryGeneratedColumn()
    id: number;
    @Column({default: ''})
    code: string;
    @Column({unique: true})
    email: string;
    @Column()
    expiresAt: Date;
    @ManyToOne(()=>Users, (user)=>user.id)
    @JoinColumn({
        name: "userId",
        referencedColumnName: 'id'
    })
    private user!: Users;
}
