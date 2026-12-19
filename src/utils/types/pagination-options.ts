export type SortOrder = 1 | -1;

export type DefaultFilter = Record<string, never>;

/**
 * Global pagination options. Pass a model-specific filter and sort-field union
 * to specialize it per repository:
 *
 * `PaginationOptions<UserFilter, UserSortField>`
 */
export type PaginationOptions<
  TFilter extends object = DefaultFilter,
  TSortField extends string = string,
> = {
  page: number;
  limit: number;
  sortBy?: TSortField;
  sortOrder?: SortOrder;
  filter?: TFilter;
};

/**
 * Typed paginated response.
 *
 * `PaginatedResult<User, 'users'>` produces:
 * `{ users: User[]; totalUsers: number; currentPage: number; totalPages: number }`
 */
export type PaginatedResult<
  TItem,
  TCollection extends string = 'items',
> = {
  [K in TCollection]: TItem[];
} & {
  [K in `total${Capitalize<TCollection>}`]: number;
} & {
  currentPage: number;
  totalPages: number;
};

export function buildPaginatedResult<TItem, TCollection extends string>(
  collection: TCollection,
  items: TItem[],
  total: number,
  options: Pick<PaginationOptions, 'page' | 'limit'>,
): PaginatedResult<TItem, TCollection> {
  const totalPages = options.limit > 0 ? Math.ceil(total / options.limit) : 0;

  return {
    [collection]: items,
    [`total${capitalize(collection)}`]: total,
    currentPage: options.page,
    totalPages,
  } as PaginatedResult<TItem, TCollection>;
}

function capitalize(value: string): string {
  return value.length > 0 ? `${value[0]!.toUpperCase()}${value.slice(1)}` : value;
}


export interface IPaginationOptions {
  page: number;
  limit: number;
}