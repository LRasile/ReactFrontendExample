/**
 * TypeScript types for Apache Superset API responses
 */

export interface SupersetConfig {
  baseUrl: string;
  username: string;
  password: string;
}

export interface SupersetLoginResponse {
  access_token: string;
  refresh_token?: string;
}

export interface SupersetDashboard {
  id: number;
  dashboard_title: string;
  slug?: string;
  published?: boolean;
  url?: string;
  changed_by?: string;
  changed_by_name?: string;
  changed_by_url?: string;
  changed_on?: string;
  changed_on_delta_humanized?: string;
  charts?: Array<{
    id: number;
    chart_name: string;
  }>;
  thumbnail_url?: string;
  description?: string;
  css?: string;
  json_metadata?: string;
  owners?: Array<{
    id: number;
    username: string;
    first_name?: string;
    last_name?: string;
  }>;
  roles?: Array<{
    id: number;
    name: string;
  }>;
  tags?: Array<{
    id: number;
    name: string;
    type: string;
  }>;
}

export interface SupersetDashboardListResponse {
  count: number;
  result: SupersetDashboard[];
  ids?: number[];
}

export interface SupersetApiError {
  message?: string;
  error?: string;
  errors?: Array<{
    field?: string;
    message: string;
  }>;
}
