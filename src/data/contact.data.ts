import { siteConfig } from '@/config';

export interface BusinessHourItem {
  days: string;
  hours: string;
}

export interface SocialLinkItem {
  label: string;
  href: string;
}

export const contactInfo = {
  address: {
    title: 'Global Engineering Campus',
    line1: '4800 Precision Parkway, Suite 200',
    line2: 'Industrial Innovation District, Stuttgart / Detroit',
  },
  phone: siteConfig.phone,
  email: siteConfig.email,
  whatsapp: {
    display: '+1 (800) 555-0199',
    href: 'https://wa.me/18005550199',
  },
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Stuttgart%20Industrial%20District&t=&z=12&ie=UTF8&iwloc=&output=embed',
  businessHours: [
    { days: 'Monday – Friday', hours: '07:00 – 19:00 CET / EST' },
    { days: 'Saturday', hours: '08:30 – 14:00 (Scheduled Audits)' },
    { days: 'Production & AOG Desk', hours: '24/7 Autonomous Support' },
  ] satisfies readonly BusinessHourItem[],
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'YouTube', href: 'https://www.youtube.com' },
    { label: 'X (Twitter)', href: 'https://x.com' },
  ] satisfies readonly SocialLinkItem[],
} as const;
