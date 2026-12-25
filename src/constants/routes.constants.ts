export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PRODUCTS: '/products',
  INDUSTRIES: '/industries',
  GALLERY: '/gallery',
  CERTIFICATIONS: '/certifications',
  CONTACT: '/contact',
  PRIVACY: '/privacy-policy',
  TERMS: '/terms',
  NOT_FOUND: '*',
} as const;

export type AppRoutePath = (typeof ROUTES)[keyof typeof ROUTES];
