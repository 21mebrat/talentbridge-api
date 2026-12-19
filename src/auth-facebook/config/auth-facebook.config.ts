import { registerAs } from '@nestjs/config';
import {
  IsDefined,
  IsNotEmpty,
  IsString,
} from 'class-validator';

import type { AuthFacebookConfig } from './auth-facebook-config.type.js';
import validateConfig from '../../utils/validate-config.js';

class EnvironmentVariableValidator {
  @IsDefined()
  @IsString()
  @IsNotEmpty()
  FACEBOOK_APP_ID!: string;

  @IsDefined()
  @IsString()
  @IsNotEmpty()
  FACEBOOK_APP_SECRET!: string;
}

export default registerAs<AuthFacebookConfig>('authfacebook', () => {
  validateConfig(process.env, EnvironmentVariableValidator);

  return {
    applicationId: process.env.FACEBOOK_APP_ID!,
    applicationSecret: process.env.FACEBOOK_APP_SECRET!,
  };
});