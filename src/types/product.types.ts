export interface ProductSpecification {
  label: string;
  value: string;
}

export type ProductCategory =
  | 'All'
  | 'Aerospace'
  | 'E-Mobility'
  | 'Robotics'
  | 'Energy';

export interface ProductItem {
  id: string;
  sku: string;
  slug: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  applications: readonly string[];
  specifications: readonly ProductSpecification[];
  industries: readonly string[];
}
