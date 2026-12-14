import { registerAs } from '@nestjs/config';
import {
  IsDefined,
  IsNotEmpty,
  IsString,
  IsOptional,
} from 'class-validator';
import ms from 'ms';

import type { AuthConfig } from './auth-config.type.js';
import validateConfig from '../../utils/validate-config.js';

class EnvironmentVariablesValidator {
  @IsDefined()
  @IsString()
  @IsNotEmpty()
  AUTH_SECRET!: string;

  @IsOptional()
  @IsString()
  AUTH_EXPIRES?: string;

  @IsDefined()
  @IsString()
  @IsNotEmpty()
  AUTH_REFRESH_SECRET!: string;

  @IsOptional()
  @IsString()
  AUTH_REFRESH_EXPIRES?: string;

  @IsDefined()
  @IsString()
  @IsNotEmpty()
  AUTH_FORGOT_SECRET!: string;

  @IsOptional()
  @IsString()
  AUTH_FORGOT_EXPIRES?: string;

  @IsDefined()
  @IsString()
  @IsNotEmpty()
  AUTH_CONFIRM_EMAIL_SECRET!: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  AUTH_CONFIRM_EMAIL_EXPIRES?: string;
}

function validateDuration(value: string): ms.StringValue {
  return value as ms.StringValue;
}

export default registerAs<AuthConfig>('auth', () => {
  validateConfig(process.env, EnvironmentVariablesValidator);

  return {
    secret: process.env.AUTH_SECRET!,
    expires: validateDuration(process.env.AUTH_EXPIRES ?? '15m'),

    refreshSecret: process.env.AUTH_REFRESH_SECRET!,
    refreshExpires: validateDuration(
      process.env.AUTH_REFRESH_EXPIRES ?? '30d',
    ),

    forgotSecret: process.env.AUTH_FORGOT_SECRET!,
    forgotExpires: validateDuration(
      process.env.AUTH_FORGOT_EXPIRES ?? '10m',
    ),

    confirmEmailSecret: process.env.AUTH_CONFIRM_EMAIL_SECRET!,
    confirmEmailExpires: validateDuration(
      process.env.AUTH_CONFIRM_EMAIL_EXPIRES ?? '1d',
    ),
  };
});