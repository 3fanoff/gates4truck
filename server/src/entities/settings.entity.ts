import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: 'settings' })
export class SettingsEntity {
    @PrimaryColumn()
    key: string;

    @Column('text')
    value: string | number | boolean;

    @Column('text')
    description: string;

    @UpdateDateColumn({ name: 'updated_on' })
    updatedOn: Date;

    @CreateDateColumn({ name: 'created_on' })
    createdOn: Date;
}