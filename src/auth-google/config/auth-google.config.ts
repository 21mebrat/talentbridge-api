
import { registerAs } from '@nestjs/config';
import {
  IsDefined,
  IsNotEmpty,
  IsString,
} from 'class-validator';

import validateConfig from '../../utils/validate-config.js';          // one more "../"
import type { AuthGoogleConfig } from './auth-google-config.type.js';

class EnvironmentVariableValidator {
  @IsDefined()
  @IsString()
  @IsNotEmpty()
  GOOGLE_CLIENT_ID!: string;

  @IsDefined()
  @IsString()
  @IsNotEmpty()
  GOOGLE_CLIENT_SECRET!: string;
}

export default registerAs<AuthGoogleConfig>('googleAuth', () => {
  validateConfig(process.env, EnvironmentVariableValidator);

  return {
    googleClientId: process.env.GOOGLE_CLIENT_ID!,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  };
});
