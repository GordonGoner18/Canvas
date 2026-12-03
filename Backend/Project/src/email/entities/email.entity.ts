import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('EmailEntetyForReg')
export class EmailEntetyForReg {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({default: ''})
    code: string;
    @Column({unique: true})
    email: string;
    @Column()
    expiresAt: Date;
}

