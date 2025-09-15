import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { TruckService } from './truck.service';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { entities } from './entities';
import { TruckController } from './truck.controller';
import { GateService } from './gate.service';
import { GateController } from './gate.controller';
import { SlotService } from "./slot.service";
import { SlotController } from "./slot.controller";
import { SettingsModule } from './modules/settings/settings.module';
import { GateEntity } from "./entities/gate.entity";
import { TruckEntity } from "./entities/truck.entity";
import { SlotEntity } from "./entities/slot.entity";
import { LoggerMiddleware } from "./middlewares/logger.middleware";
import { ConfigModule, ConfigService } from '@nestjs/config';
import databaseConfig from "./configs/database.config";
import { resolve } from 'node:path';

console.log(resolve(__dirname, '../.env'));

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            imports: [
                ConfigModule.forRoot({
                    load: [databaseConfig],
                })
            ],
            useFactory: (configService: ConfigService) => {
                return configService.get('database') as TypeOrmModuleOptions;
            },
            inject: [ConfigService],
        }),
        TypeOrmModule.forFeature([GateEntity, TruckEntity, SlotEntity]),
        SettingsModule,
    ],
    controllers: [AppController, TruckController, GateController, SlotController],
    providers: [TruckService, GateService, SlotService],
})
export class AppModule implements NestModule {
    configure(consumer: MiddlewareConsumer): any {
        consumer.apply(LoggerMiddleware).forRoutes({ path: '/trucks/add', method: RequestMethod.POST});
    }
}
