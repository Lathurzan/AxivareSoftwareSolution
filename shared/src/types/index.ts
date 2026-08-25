export type PaginationQuery = {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};

export type FilterParams<T> = PaginationQuery & Partial<T>;

export type DynamicMetadataProps = {
  params: Promise<{ slug?: string; id?: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
