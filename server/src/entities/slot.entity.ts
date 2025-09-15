import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { GateEntity } from './gate.entity';
import { TruckEntity } from './truck.entity';

@Entity({
    name: 'slot',
    orderBy: { date: 'DESC' },
})
export class SlotEntity {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column()
    number: number;

    @Column({ type: 'date' })
    @Index('date_slot_idx')
    date: Date;

    @ManyToOne(() => GateEntity, (gate) => gate.slot, { nullable: false })
    @JoinColumn({ name: 'gate_id' })
    gate: GateEntity;

    @ManyToOne(() => TruckEntity, (truck) => truck.slot, { nullable: false })
    @JoinColumn({ name: 'truck_id' })
    truck: TruckEntity;
}
