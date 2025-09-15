import { ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class LoggerPipe implements PipeTransform{
    transform(value: any, metadata: ArgumentMetadata) {
        console.log('Raw data received:', value);
        console.log('Metadata:', metadata);
        return value;
    }
}