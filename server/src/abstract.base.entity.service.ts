import { FindOptionsWhere, ObjectLiteral, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { DeepPartial } from 'typeorm/common/DeepPartial';
import { AbstractBaseEntity } from './entities/abstract.base.entity';
import { isNil } from '@nestjs/common/utils/shared.utils';

export abstract class AbstractBaseEntityService<ENTITY extends AbstractBaseEntity & ObjectLiteral> {
    protected constructor(protected readonly repository: Repository<ENTITY>) {}

    abstract entityName: string;

    async findById(id: number) {
        const truck = await this.repository.findOneBy({ id } as FindOptionsWhere<ENTITY> | FindOptionsWhere<ENTITY>[]);
        if (!truck) {
            throw new NotFoundException(`${this.entityName} with id ${id} not found`);
        }
        return truck;
    }

    async getList(): Promise<ENTITY[]> {
        return this.repository.find();
    }

    async create(dto: DeepPartial<ENTITY>): Promise<ENTITY> {
        const entity = this.repository.create(dto);
        return this.repository.save(entity);
    }

    async update(id: number, dto: DeepPartial<ENTITY>): Promise<ENTITY> {
        await this.repository.update({ id } as FindOptionsWhere<ENTITY> | FindOptionsWhere<ENTITY>[], dto);

        const updatedEntity = await this.repository.findOneBy({ id } as FindOptionsWhere<ENTITY> | FindOptionsWhere<ENTITY>[]);
        if (!updatedEntity) {
            throw new NotFoundException(`${this.entityName} with id ${id} not found`);
        }
        return updatedEntity;
    }

    async delete(id: number): Promise<boolean> {
        const deletedResult = await this.repository.delete({ id } as FindOptionsWhere<ENTITY> | FindOptionsWhere<ENTITY>[]);
        if (isNil(deletedResult.affected)) return false;
        return deletedResult.affected > 0;
    }
}
