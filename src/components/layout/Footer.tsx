import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useState, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/brand';
import { BackgroundPattern, Button, Container } from '@/components/ui';
import { siteConfig } from '@/config';
import { ROUTES } from '@/constants';
import { contactInfo, footerColumns } from '@/data';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = newsletterEmail.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setNewsletterError('Enter a valid business email address.');
      setIsSubscribed(false);
      return;
    }

    setNewsletterError(null);
    setIsSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-border-subtle bg-surface-secondary text-text-secondary">
      <BackgroundPattern variant="dots" className="opacity-20" />

      <Container className="relative z-10 py-16 lg:py-20">
        {/* Top Row: Brand Summary + Newsletter */}
        <div className="grid grid-cols-1 gap-10 border-b border-border-subtle pb-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-6">
            <Link
              to={ROUTES.HOME}
              aria-label={siteConfig.name}
              className="inline-flex transition-opacity hover:opacity-90"
            >
              <BrandLogo size="md" />
            </Link>
            <p className="max-w-lg text-sm leading-relaxed text-text-secondary">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vectra Precision on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-primary text-text-secondary transition-colors hover:border-brand-500/40 hover:text-brand-500"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vectra Precision on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-primary text-text-secondary transition-colors hover:border-brand-500/40 hover:text-brand-500"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
              <a
                href={siteConfig.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vectra Precision Global Portal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-primary text-text-secondary transition-colors hover:border-brand-500/40 hover:text-brand-500"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                aria-label="Email Vectra Precision Engineering"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-primary text-text-secondary transition-colors hover:border-brand-500/40 hover:text-brand-500"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface-primary p-5 shadow-precision-sm sm:p-6 lg:col-span-6">
            <h2 className="font-display text-base font-semibold text-text-primary">
              Engineering &amp; Capacity Briefings
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">
              Quarterly updates on 5-axis capacity, metallurgical tolerances, and ISO
              compliance bulletins.
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="mt-4 flex flex-col gap-2.5 sm:flex-row"
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Business email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(event) => {
                  setNewsletterEmail(event.target.value);
                  if (newsletterError) {
                    setNewsletterError(null);
                  }
                }}
                placeholder="name@company.com"
                aria-invalid={Boolean(newsletterError)}
                className="min-h-[44px] flex-1 rounded-lg border border-border-subtle bg-surface-secondary px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                className="min-h-[44px] shrink-0"
              >
                Subscribe
              </Button>
            </form>

            {newsletterError && (
              <p role="alert" className="mt-2 text-xs text-accent-crimson">
                {newsletterError}
              </p>
            )}
            {isSubscribed && (
              <p
                role="status"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-accent-emerald"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Subscribed to quarterly engineering briefings.
              </p>
            )}
          </div>
        </div>

        {/* Middle Row: 4 Navigation Columns + Contact Details */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-8 sm:col-span-2 sm:grid-cols-4 lg:col-span-8">
            {footerColumns.map((column) => (
              <div key={column.heading}>
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-text-primary">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-text-secondary transition-colors hover:text-brand-500"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-4 sm:col-span-2 lg:col-span-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-text-primary">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                  aria-hidden="true"
                />
                <span>
                  {contactInfo.address.line1}, {contactInfo.address.line2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-brand-500"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="transition-colors hover:text-brand-500"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-brand-500"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="break-all transition-colors hover:text-brand-500"
                >
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row: Copyright & Legal Links */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-8 text-[13px] text-text-muted sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              &copy; {String(currentYear)} {siteConfig.name}. All rights reserved.
            </p>
            <p className="text-[13px] text-text-muted">
              Demo website. Company and data are fictional.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              to={ROUTES.PRIVACY}
              className="transition-colors hover:text-text-primary"
            >
              Privacy Policy
            </Link>
            <Link
              to={ROUTES.TERMS}
              className="transition-colors hover:text-text-primary"
            >
              Terms of Service
            </Link>
            <span className="text-[13px] font-semibold uppercase tracking-wider text-brand-500">
              AS9100D &middot; ISO 9001:2015
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
