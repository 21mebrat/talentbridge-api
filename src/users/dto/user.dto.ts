
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

import { AuthProvidersEnum } from '../../auth/auth-providers.enum.js';
import { RoleDto } from '../../roles/dto/role.dto.js';
import { StatusEnum } from '../../statuses/status.enum.js';

export class UserDto {
    @ApiProperty({
        type: String,
        example: '65f1a2b3c4d5e6f789012345',
    })
    @Expose()
    id!: string;

    @ApiProperty({
        type: String,
        example: 'Abebe',
    })
    @Expose()
    firstName!: string;

    @ApiProperty({
        type: String,
        example: 'Kebede',
    })
    @Expose()
    lastName!: string;

    @ApiProperty({
        type: String,
        example: 'abebe@example.com',
    })
    @Expose()
    email!: string;

    @ApiPropertyOptional({
        type: String,
        example: '+251911123456',
        nullable: true,
    })
    @Expose()
    phone?: string | null;

    @ApiProperty({
        enum: AuthProvidersEnum,
        example: AuthProvidersEnum.EMAIL,
    })
    @Expose()
    provider!: AuthProvidersEnum;

    @ApiPropertyOptional({
        type: String,
        example: 'male',
        nullable: true,
    })
    @Expose()
    gender?: string | null;

    @ApiPropertyOptional({
        type: String,
        example: '65f1a2b3c4d5e6f789012346',
        nullable: true,
    })
    @Expose()
    avatarFileId?: string | null;

    @ApiPropertyOptional({
        type: Date,
        nullable: true,
    })
    @Expose()
    emailVerifiedAt?: Date | null;

    @ApiProperty({
        type: () => [RoleDto],
    })
    @Expose()
    @Type(() => RoleDto)
    roles!: RoleDto[];

    @ApiProperty({
        enum: StatusEnum,
        example: StatusEnum.ACTIVE,
    })
    @Expose()
    status!: StatusEnum;

    @ApiProperty({
        type: String,
        example: 'en',
    })
    @Expose()
    preferredLanguage!: string;

    @ApiProperty({
        type: Date,
    })
    @Expose()
    createdAt!: Date;

    @ApiProperty({
        type: Date,
    })
    @Expose()
    updatedAt!: Date;
}
