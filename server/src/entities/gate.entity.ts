import { Column, Entity, OneToMany } from 'typeorm';
import { SlotEntity } from './slot.entity';
import { AbstractBaseEntity } from './abstract.base.entity';

@Entity({
    name: 'gate',
})
export class GateEntity extends AbstractBaseEntity {
    @Column({ type: 'varchar', length: 64 })
    name: string;

    @Column({ type: 'int', unique: true, nullable: false })
    number: number;

    @OneToMany(() => SlotEntity, (slot) => slot.gate)
    slot: SlotEntity[];
}
