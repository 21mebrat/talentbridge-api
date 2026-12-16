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
  Development = 'development',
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
  @IsInt()
  @Min(1)
  @Max(65535)
  PORT?: number;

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
  const env = validateConfig(process.env, EnvironmentVariablesValidator);

  const nodeEnv = env.NODE_ENV ?? Environment.Development;
  const isProduction = nodeEnv === Environment.Production;

  const rawOrigins = env.APP_CORS_ORIGINS ?? env.FRONTEND_DOMAIN;

  // In production, do not guess where the frontend lives.
  if (isProduction && !rawOrigins) {
    throw new Error(
      'Set APP_CORS_ORIGINS or FRONTEND_DOMAIN when NODE_ENV=production',
    );
  }

  const corsOrigins = (rawOrigins ?? 'http://localhost:3001')
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  if (isProduction && corsOrigins.includes('*')) {
    throw new Error('CORS origins must not contain * in production');
  }

  return {
    nodeEnv,
    name: env.APP_NAME,
    pwd: process.cwd(),
    frontendDomain: env.FRONTEND_DOMAIN,
    backendDomain: env.BACKEND_DOMAIN ?? 'http://localhost:3000',
    corsOrigins,
    port: env.APP_PORT ?? env.PORT ?? 3000,
    apiPrefix: env.API_PREFIX ?? 'api',
    fallbackLanguage: env.APP_FALLBACK_LANGUAGE ?? 'en',
    headerLanguage: env.APP_HEADER_LANGUAGE ?? 'accept-language',
  };
});