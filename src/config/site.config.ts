import { ROUTES } from '@/constants';
import type { NavItem } from '@/types';
import { envConfig } from './env.config';

export const siteConfig = {
  name: envConfig.appName,
  shortName: 'Vectra',
  tagline: 'Precision Industrial Engineering & Autonomous Manufacturing',
  description:
    'Enterprise-grade precision manufacturing, 5-axis CNC production, and ISO-certified industrial engineering solutions.',
  url: envConfig.appUrl,
  email: 'engineering@vectraprecision.example.com',
  phone: '+1 (800) 555-0199',
  navigation: [
    { label: 'Home', path: ROUTES.HOME },
    { label: 'About', path: ROUTES.ABOUT },
    { label: 'Products', path: ROUTES.PRODUCTS },
    { label: 'Industries', path: ROUTES.INDUSTRIES },
    { label: 'Gallery', path: ROUTES.GALLERY },
    { label: 'Certifications', path: ROUTES.CERTIFICATIONS },
    { label: 'Contact', path: ROUTES.CONTACT },
  ] satisfies NavItem[],
} as const;
