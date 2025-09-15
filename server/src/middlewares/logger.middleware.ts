import { Injectable, NestMiddleware } from "@nestjs/common";
import { Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: (error?: any) => void) {
        console.log('Request Body:', req.body);
        console.log('Request Query:', req.query);
        console.log('Request Params:', req.params);
        console.log('Request Headers:', req.headers);
        console.log('Request Method:', req.method);
        console.log('Request URL:', req.url);
        next();
    }
}