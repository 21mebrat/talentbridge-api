
import { registerAs } from '@nestjs/config';
import {
  IsDefined,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
} from 'class-validator';

import type { AppConfig } from './app-config.type.js';
import validateConfig from '../utils/validate-config.js';

enum Environment {
  Development = 'developement',
  Production = 'production',
  Test = 'test',
}

class EnvironmentVariablesValidator {
  @IsOptional()
  @IsEnum(Environment)
  NODE_ENV?: Environment;

  @IsDefined()
  @IsString()
  @IsNotEmpty()
  APP_NAME!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(65535)
  APP_PORT?: number;

  @IsOptional()
  @IsUrl({ require_tld: false })
  FRONTEND_DOMAIN?: string;

  @IsOptional()
  @IsUrl({ require_tld: false })
  BACKEND_DOMAIN?: string;

  @IsOptional()
  @IsString()
  APP_CORS_ORIGINS?: string;

  @IsOptional()
  @IsString()
  API_PREFIX?: string;

  @IsOptional()
  @IsString()
  APP_FALLBACK_LANGUAGE?: string;

  @IsOptional()
  @IsString()
  APP_HEADER_LANGUAGE?: string;
}

export default registerAs<AppConfig>('app', () => {
  validateConfig(process.env, EnvironmentVariablesValidator);

  const frontendDomain = process.env.FRONTEND_DOMAIN;

  const corsOrigins = (
    process.env.APP_CORS_ORIGINS ??
    frontendDomain ??
    'http://localhost:3001'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return {
    nodeEnv: process.env.NODE_ENV ?? Environment.Development,

    name: process.env.APP_NAME!,

    pwd: process.env.PWD || process.cwd(),

    frontendDomain,

    backendDomain:
      process.env.BACKEND_DOMAIN ?? 'http://localhost:3000',

    corsOrigins,

    port: process.env.PORT
      ? Number(process.env.PORT)
      : 3000,

    apiPrefix: process.env.API_PREFIX ?? 'api',

    fallbackLanguage:
      process.env.APP_FALLBACK_LANGUAGE ?? 'en',

    headerLanguage:
      process.env.APP_HEADER_LANGUAGE ?? 'accept-language',
  };
});
