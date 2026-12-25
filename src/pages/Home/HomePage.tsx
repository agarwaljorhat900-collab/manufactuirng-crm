import { lazy, Suspense } from 'react';
import { LoadingFallback } from '@/components/common';
import { AboutSection } from '@/components/sections/AboutSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { SeoHead } from '@/components/seo';
import { ROUTES } from '@/constants';
import { buildOrganizationSchema } from '@/seo';

const ProductsSection = lazy(
  () => import('@/components/sections/ProductsSection')
);
const ManufacturingProcessSection = lazy(
  () => import('@/components/sections/ManufacturingProcessSection')
);
const IndustriesSection = lazy(
  () => import('@/components/sections/IndustriesSection')
);
const WhyChooseUsSection = lazy(
  () => import('@/components/sections/WhyChooseUsSection')
);
const GallerySection = lazy(
  () => import('@/components/sections/GallerySection')
);
const TestimonialsAndCasesSection = lazy(
  () => import('@/components/sections/TestimonialsAndCasesSection')
);
const CtaBannerSection = lazy(
  () => import('@/components/sections/CtaBannerSection')
);
const ContactSection = lazy(
  () => import('@/components/sections/ContactSection')
);

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Precision-Engineered Components for Global Industry"
        description="Vectra Precision manufactures mission-critical 5-axis CNC components, turbine assemblies, and automated industrial systems to ±0.002 mm tolerances."
        canonicalPath={ROUTES.HOME}
        structuredData={buildOrganizationSchema()}
      />
      <HeroSection />
      <AboutSection />
      <Suspense fallback={<LoadingFallback label="Loading engineered portfolio..." />}>
        <ProductsSection />
      </Suspense>
      <Suspense fallback={<LoadingFallback label="Loading manufacturing process..." />}>
        <ManufacturingProcessSection />
      </Suspense>
      <Suspense fallback={<LoadingFallback label="Loading global industries..." />}>
        <IndustriesSection />
      </Suspense>
      <Suspense fallback={<LoadingFallback label="Loading enterprise advantages..." />}>
        <WhyChooseUsSection />
      </Suspense>
      <Suspense fallback={<LoadingFallback label="Loading facility gallery..." />}>
        <GallerySection />
      </Suspense>
      <Suspense fallback={<LoadingFallback label="Loading client proof & case studies..." />}>
        <TestimonialsAndCasesSection />
      </Suspense>
      <Suspense fallback={null}>
        <CtaBannerSection />
      </Suspense>
      <Suspense fallback={<LoadingFallback label="Loading contact & RFQ desk..." />}>
        <ContactSection />
      </Suspense>
    </>
  );
}

export default HomePage;
