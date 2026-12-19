import {
  PartialType,
  PickType,
} from '@nestjs/mapped-types';

import {
  ApiPropertyOptional,
} from '@nestjs/swagger';

import {
  IsArray,
  IsEnum,
  IsMongoId,
  IsOptional,
  ArrayUnique,
} from 'class-validator';

import { StatusEnum } from '../../statuses/status.enum.js';
import { UserCreateDto } from './create-user.dto.js';

export class UserUpdateDto extends PartialType(
  PickType(
    UserCreateDto,
    [
      'firstName',
      'lastName',
      'email',
      'phone',
      'gender',
      'preferredLanguage',
    ] as const,
  ),
) {
  @ApiPropertyOptional({
    type: [String],
    example: [
      '65f1a2b3c4d5e6f789012345',
    ],
  })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsMongoId({ each: true })
  roleIds?: string[];

  @ApiPropertyOptional({
    enum: StatusEnum,
    example: StatusEnum.ACTIVE,
  })
  @IsOptional()
  @IsEnum(StatusEnum)
  status?: StatusEnum;
}