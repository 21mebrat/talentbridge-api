
import { Type } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationResponseDto<T> {
  data!: T[];
  totalItems!: number;
  currentPage!: number;
  totalPages!: number;
}

export function PaginationResponse<T>(classReference: Type<T>) {
  abstract class Pagination {
    @ApiProperty({
      type: [classReference],
    })
    data!: T[];

    @ApiProperty({
      type: Number,
      example: 33,
    })
    totalItems!: number;

    @ApiProperty({
      type: Number,
      example: 1,
    })
    currentPage!: number;

    @ApiProperty({
      type: Number,
      example: 4,
    })
    totalPages!: number;
  }

  Object.defineProperty(Pagination, 'name', {
    writable: false,
    value: `Pagination${classReference.name}ResponseDto`,
  });

  return Pagination;
}
