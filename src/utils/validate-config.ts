
import { plainToInstance } from 'class-transformer';
import type { ClassConstructor } from 'class-transformer';
import { validateSync } from 'class-validator';

function validateConfig<T extends object>(
  config: Record<string, unknown>,
  envVariablesClass: ClassConstructor<T>,
): T {
  const validatedConfig = plainToInstance(
    envVariablesClass,
    config,
    {
      enableImplicitConversion: true,
    },
  );

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const errorMessages = errors
      .map((error) =>
        Object.values(error.constraints ?? {}).join(', '),
      )
      .join('; ');

    throw new Error(`Configuration validation error: ${errorMessages}`);
  }

  return validatedConfig;
}

export default validateConfig;
