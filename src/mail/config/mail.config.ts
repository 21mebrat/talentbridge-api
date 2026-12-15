
import { registerAs } from '@nestjs/config';
import {
  IsBoolean,
  IsDefined,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

import type { MailConfig } from './mail-config.type.js';
import validateConfig from '../../utils/validate-config.js';

class EnvironmentVariablesValidator {
  @IsDefined()
  @IsInt()
  @Min(1)
  @Max(65535)
  MAIL_PORT!: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  MAIL_HOST?: string;

  @IsOptional()
  @IsString()
  MAIL_USER?: string;

  @IsOptional()
  @IsString()
  MAIL_PASSWORD?: string;

  @IsOptional()
  @IsEmail()
  MAIL_DEFAULT_EMAIL?: string;

  @IsOptional()
  @IsString()
  MAIL_DEFAULT_NAME?: string;

  @IsDefined()
  @IsBoolean()
  MAIL_IGNORE_TLS!: boolean;

  @IsDefined()
  @IsBoolean()
  MAIL_SECURE!: boolean;

  @IsDefined()
  @IsBoolean()
  MAIL_REQUIRE_TLS!: boolean;
}

export default registerAs<MailConfig>('mail', () => {
  validateConfig(process.env, EnvironmentVariablesValidator);

  return {
    port: Number(process.env.MAIL_PORT),
    host: process.env.MAIL_HOST,
    user: process.env.MAIL_USER,
    password: process.env.MAIL_PASSWORD,
    defaultEmail: process.env.MAIL_DEFAULT_EMAIL,
    defaultName: process.env.MAIL_DEFAULT_NAME,
    ignoreTLS: process.env.MAIL_IGNORE_TLS === 'true',
    secure: process.env.MAIL_SECURE === 'true',
    requireTLS: process.env.MAIL_REQUIRE_TLS === 'true',
  };
});
