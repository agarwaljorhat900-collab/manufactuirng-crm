export type ThemeMode = 'light' | 'dark' | 'system';

export type ResolvedTheme = 'light' | 'dark';

export interface NavItem {
  label: string;
  path: string;
  description?: string;
  external?: boolean;
}

export interface MediaAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  pageSize: number;
}
