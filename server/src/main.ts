import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as process from "node:process";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.enableCors({
        origin: 'http://127.0.0.1:8080'
    });
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            transform: true,
            transformOptions: {
                enableImplicitConversion: true,
                //exposeDefaultValues: true,
            },
            skipNullProperties: false,
        }),
    );
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap().then(
    () => {
        console.log('application run successfully');
        console.log(process.env.TZ, new Date().toLocaleString());
    },
    (e) => {
        console.error(e);
    },
);
