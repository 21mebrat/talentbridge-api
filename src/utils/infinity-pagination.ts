
import { PaginationResponseDto } from './dto/infinity-pagination-response.dto.js';
import type { IPaginationOptions } from './types/pagination-options.js';

export const pagination = <T>(
  data: T[],
  totalItems: number,
  options: IPaginationOptions,
): PaginationResponseDto<T> => {
  const currentPage = options.page;
  const totalPages = Math.ceil(totalItems / options.limit);

  return {
    data,
    totalItems,
    currentPage,
    totalPages,
  };
};
