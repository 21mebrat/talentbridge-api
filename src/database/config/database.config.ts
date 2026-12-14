
import { registerAs } from '@nestjs/config';
import {
  IsDefined,
  IsNotEmpty,
  IsString,
} from 'class-validator';

import type { DatabaseConfig } from './database-config.type.js';
import validateConfig from '../../utils/validate-config.js';

class EnvironmentVariablesValidator {
  @IsDefined()
  @IsString()
  @IsNotEmpty()
  DATABASE_URL!: string;
}

export default registerAs<DatabaseConfig>('database', () => {
  validateConfig(process.env, EnvironmentVariablesValidator);

  return {
    url: process.env.DATABASE_URL!,
  };
});
