import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private readonly configService:ConfigService){}
  getHello(): string {
    return `hello world ${this.configService.getOrThrow("database.url")} and ${this.configService.getOrThrow("auth.secret")}`;
  }
}
