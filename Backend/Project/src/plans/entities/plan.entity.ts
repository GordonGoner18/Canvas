import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../../users/entities/user.entity.js";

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
    @Column({default: false})
    checked: boolean;
    @Column({nullable: true, default: null})
    checkdate: Date;
    @Column()
    until: Date;
    @ManyToOne(()=> Users)
    @JoinColumn({
        name: 'userId',
        referencedColumnName: 'id',
    })
    user!: Users
}
