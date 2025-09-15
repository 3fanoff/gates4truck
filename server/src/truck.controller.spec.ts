import { Test, TestingModule } from '@nestjs/testing';
import { TruckController } from './truck.controller';
import { TruckService } from './truck.service';
import { TruckEntity } from './entities/truck.entity';

import { TruckDto } from './dtos/truck.dto';

describe('TruckController', () => {
    let truckController: TruckController;
    const mockTruckService = {
        findById: jest.fn(),
        getList: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
    };
    const truckEntity = new TruckEntity();
    truckEntity.id = 100;
    truckEntity.carNumber = 'carNumber001';

    beforeEach(async () => {
        const app: TestingModule = await Test.createTestingModule({
            controllers: [TruckController],
            providers: [
                {
                    provide: TruckService,
                    useValue: mockTruckService,
                },
            ],
        }).compile();

        truckController = app.get<TruckController>(TruckController);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('getList => should return array', async () => {
        jest.spyOn(mockTruckService, 'getList').mockResolvedValue([]);

        const list = await truckController.getList();
        expect(mockTruckService.getList).toHaveBeenCalled();
        expect(list).toBeInstanceOf(Array);
    });

    const getOneData = [
        { testName: 'should return truck object', id: 100, response: { id: 100, carNumber: '', carVendor: '' } },
        { testName: 'should return NotFound object', id: 101, response: { statusCode: 404 } },
    ];

    describe.each(getOneData)('getOne', (testData) => {
        it(testData.testName, async () => {
            jest.spyOn(mockTruckService, 'findById').mockResolvedValue(testData.response);

            const truck = await truckController.getOne(testData.id);
            expect(mockTruckService.findById).toHaveBeenCalledWith(testData.id);
            if (testData.response.id) {
                expect(truck).toEqual({
                    id: expect.any(Number) as number,
                    carNumber: expect.any(String) as string,
                    carVendor: expect.any(String) as string,
                });
                expect(truck).toHaveProperty('id', testData.id);
            } else {
                expect(truck).toHaveProperty('statusCode', 404);
            }
        });
    });

    it('create => should return truck object', async () => {
        const body = { carNumber: 'someNumber', carVendor: 'someVendor', weight: 3400 } as TruckDto;
        const truckEntity = Object.assign(new TruckEntity(), body, { id: 100, isActive: true });
        jest.spyOn(mockTruckService, 'create').mockReturnValue(truckEntity);

        const truck = await truckController.create(body);
        expect(mockTruckService.create).toHaveBeenCalledWith(body);
        expect(truck).toEqual<TruckEntity>(truckEntity);
        expect(truck).toHaveProperty('id', 100);
        expect(truck).toHaveProperty('carVendor', 'someVendor');
    });

    const editData = [
        { testName: 'should return edited truck', id: 100, body: { carNumber: 'volvo' }, response: { id: 100, carNumber: 'volvo' } },
        { testName: 'should return NotFound object', id: 101, body: { carNumber: 'volvo' }, response: { statusCode: 404 } },
    ];

    describe.each(editData)('edit', (testData) => {
        it(testData.testName, async () => {
            jest.spyOn(mockTruckService, 'update').mockResolvedValue(testData.response);

            const editedTruck = await truckController.edit(testData.id, testData.body);
            expect(mockTruckService.update).toHaveBeenCalledWith(testData.id, testData.body);
            expect(editedTruck).toEqual(testData.response);
        });
    });
});
