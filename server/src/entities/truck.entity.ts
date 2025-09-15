import { Column, Entity, OneToMany } from 'typeorm';
import { SlotEntity } from './slot.entity';
import { AbstractBaseEntity } from './abstract.base.entity';

@Entity({
    name: 'truck',
})
export class TruckEntity extends AbstractBaseEntity {
    @Column({ type: 'int', nullable: true })
    weight: number;

    @Column({ name: 'car_vendor', type: 'varchar', length: 32, nullable: true })
    carVendor: string;

    @Column({ name: 'car_number', type: 'varchar', length: 16, unique: true, nullable: false })
    carNumber: string;

    @Column({ name: 'active', default: true })
    isActive: boolean;

    @OneToMany(() => SlotEntity, (slot) => slot.truck)
    slot: SlotEntity[];
}
