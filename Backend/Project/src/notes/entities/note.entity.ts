import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../../users/entities/user.entity.js";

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
    name: string;
    @Column()
    notedate: Date;
    @ManyToOne(()=> Users, (user)=>user.id)
    @JoinColumn({
        name: 'userId',
        referencedColumnName: 'id',
    })
    user!: Users
}
