import { ROUTES } from '@/constants';

export interface FooterLinkItem {
  label: string;
  to: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly FooterLinkItem[];
}

export const footerColumns: readonly FooterColumn[] = [
  {
    heading: 'Quick Links',
    links: [
      { label: 'Home', to: ROUTES.HOME },
      { label: 'About Us', to: ROUTES.ABOUT },
      { label: 'Factory Gallery', to: ROUTES.GALLERY },
      { label: 'Certifications', to: ROUTES.CERTIFICATIONS },
      { label: 'Request a Quote', to: ROUTES.CONTACT },
    ],
  },
  {
    heading: 'Products',
    links: [
      { label: '5-Axis Turbine Rotors', to: ROUTES.PRODUCTS },
      { label: 'Hydraulic Manifolds', to: ROUTES.PRODUCTS },
      { label: 'EV Stator Housings', to: ROUTES.PRODUCTS },
      { label: 'Cryogenic Valve Bodies', to: ROUTES.PRODUCTS },
      { label: 'Harmonic Gear Rings', to: ROUTES.PRODUCTS },
    ],
  },
  {
    heading: 'Industries',
    links: [
      { label: 'Aerospace & Defense', to: ROUTES.INDUSTRIES },
      { label: 'Automobile & E-Mobility', to: ROUTES.INDUSTRIES },
      { label: 'Power & Renewable Energy', to: ROUTES.INDUSTRIES },
      { label: 'Oil, Gas & Chemical', to: ROUTES.INDUSTRIES },
      { label: 'Healthcare & Robotics', to: ROUTES.INDUSTRIES },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Technical Datasheets', to: ROUTES.PRODUCTS },
      { label: 'AS9100D & ISO Standards', to: ROUTES.CERTIFICATIONS },
      { label: '7-Stage Workflow', to: `${ROUTES.HOME}#process` },
      { label: 'Case Studies', to: `${ROUTES.HOME}#testimonials` },
      { label: 'Engineering Desk', to: ROUTES.CONTACT },
    ],
  },
];
