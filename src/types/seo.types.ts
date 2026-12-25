export interface SeoMetadata {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  noIndex?: boolean;
  keywords?: string[];
  structuredData?: Record<string, unknown>;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}
