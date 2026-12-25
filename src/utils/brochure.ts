import { siteConfig } from '@/config';
import type { ProductItem } from '@/types';

export function downloadProductBrochure(product: ProductItem): void {
  const lines = [
    `${siteConfig.name.toUpperCase()} — TECHNICAL DATASHEET`,
    `==================================================`,
    `Product Name : ${product.name}`,
    `SKU          : ${product.sku}`,
    `Category     : ${product.category}`,
    ``,
    `OVERVIEW`,
    `--------`,
    product.description,
    ``,
    `KEY SPECIFICATIONS`,
    `------------------`,
    ...product.specifications.map((spec) => `- ${spec.label}: ${spec.value}`),
    ``,
    `PRIMARY APPLICATIONS`,
    `--------------------`,
    ...product.applications.map((app) => `- ${app}`),
    ``,
    `TARGET INDUSTRIES`,
    `-----------------`,
    product.industries.join(', '),
    ``,
    `CONTACT ENGINEERING`,
    `-------------------`,
    `Email: ${siteConfig.email}`,
    `Phone: ${siteConfig.phone}`,
    `Web  : ${siteConfig.url}`,
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${product.slug}-datasheet.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
