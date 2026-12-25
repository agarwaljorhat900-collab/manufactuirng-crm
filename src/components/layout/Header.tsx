import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandLogo } from '@/components/brand';
import { Container } from '@/components/ui';
import { siteConfig } from '@/config';
import { ROUTES } from '@/constants';
import { primaryNavigation } from '@/data';
import { useScrollPosition } from '@/hooks';
import { cn } from '@/utils';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 12;

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'sticky top-0 z-40 border-b bg-white transition-all duration-300',
        isScrolled || isMobileMenuOpen
          ? 'border-border-subtle shadow-precision-md'
          : 'border-border-subtle/80'
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-3">
        <NavLink
          to={ROUTES.HOME}
          aria-label={siteConfig.name}
          className="shrink-0 transition-opacity hover:opacity-90"
        >
          <BrandLogo size="sm" className="sm:hidden" />
          <BrandLogo size="md" className="hidden sm:inline-flex" />
        </NavLink>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {primaryNavigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === ROUTES.HOME}
              className={({ isActive }) =>
                cn(
                  'relative py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-brand-500'
                    : 'text-text-secondary hover:text-text-primary'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-500"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to={ROUTES.CONTACT}
            className="btn-shimmer hidden h-10 items-center justify-center rounded-lg bg-cta-500 px-4 text-sm font-semibold text-white shadow-precision-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta-600 hover:shadow-gold-glow sm:inline-flex"
          >
            Request Quote
          </Link>
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-text-secondary transition-colors hover:border-brand-400/50 hover:text-text-primary lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border-subtle bg-surface-primary lg:hidden"
          >
            <Container className="flex flex-col gap-1.5 py-5">
              {primaryNavigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === ROUTES.HOME}
                  className={({ isActive }) =>
                    cn(
                      'flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors',
                      isActive
                        ? 'bg-brand-500/10 text-brand-400'
                        : 'text-text-secondary hover:bg-surface-secondary hover:text-text-primary'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="mt-3 border-t border-border-subtle pt-4 sm:hidden">
                <Link
                  to={ROUTES.CONTACT}
                  className="btn-shimmer inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-cta-500 px-4 py-2.5 text-sm font-semibold text-white shadow-precision-sm transition-colors hover:bg-cta-600"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
