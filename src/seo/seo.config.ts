import { siteConfig } from '@/config';
import type { SeoMetadata } from '@/types';

export const defaultSeoMetadata: SeoMetadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  canonicalPath: '/',
  ogImage: `${siteConfig.url}/images/facility-cnc.svg`,
  ogType: 'website',
  keywords: [
    'precision manufacturing',
    'CNC machining',
    'industrial engineering',
    'smart factory',
    'ISO 9001 manufacturing',
  ],
};
