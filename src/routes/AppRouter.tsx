import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SeoHead } from '@/components/seo';
import { ROUTES } from '@/constants';
import { RootLayout } from '@/layouts';
import { buildOrganizationSchema } from '@/seo';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const AboutSection = lazy(() =>
  import('@/components/sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const ProductsSection = lazy(() => import('@/components/sections/ProductsSection'));
const IndustriesSection = lazy(() => import('@/components/sections/IndustriesSection'));
const GallerySection = lazy(() => import('@/components/sections/GallerySection'));
const WhyChooseUsSection = lazy(() => import('@/components/sections/WhyChooseUsSection'));
const ContactSection = lazy(() => import('@/components/sections/ContactSection'));

interface RouteShellProps {
  title: string;
  description: string;
  canonicalPath: string;
  noIndex?: boolean;
}

function RouteShell({
  title,
  description,
  canonicalPath,
  noIndex = false,
}: RouteShellProps) {
  return (
    <>
      <SeoHead
        title={title}
        description={description}
        canonicalPath={canonicalPath}
        noIndex={noIndex}
        structuredData={buildOrganizationSchema()}
      />
      <section aria-label={title} className="min-h-[60vh] py-20">
        <div className="container-enterprise space-y-3">
          <h1 className="heading-section">{title}</h1>
          <p className="text-lead max-w-2xl">{description}</p>
        </div>
      </section>
    </>
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route
          path={ROUTES.ABOUT}
          element={
            <>
              <SeoHead
                title="About Vectra Precision"
                description="Twenty-five years of precision engineering, AS9100D & ISO 9001:2015 manufacturing excellence, and sustainable autonomous production."
                canonicalPath={ROUTES.ABOUT}
                structuredData={buildOrganizationSchema()}
              />
              <AboutSection />
            </>
          }
        />
        <Route
          path={ROUTES.PRODUCTS}
          element={
            <>
              <SeoHead
                title="Engineered Products & CNC Systems"
                description="Explore our precision 5-axis CNC turbine rotors, hydraulic manifolds, EV stator housings, cryogenic valves, and harmonic gear rings."
                canonicalPath={ROUTES.PRODUCTS}
                structuredData={buildOrganizationSchema()}
              />
              <ProductsSection />
            </>
          }
        />
        <Route
          path={ROUTES.INDUSTRIES}
          element={
            <>
              <SeoHead
                title="Industries Served"
                description="Mission-critical precision manufacturing across Aerospace, Automobile, Energy, Mining, Railway, Healthcare, and Renewable Energy."
                canonicalPath={ROUTES.INDUSTRIES}
                structuredData={buildOrganizationSchema()}
              />
              <IndustriesSection />
            </>
          }
        />
        <Route
          path={ROUTES.GALLERY}
          element={
            <>
              <SeoHead
                title="Production Facility Gallery"
                description="Inside our autonomous 5-axis CNC bays, robotic pallet pools, Zeiss CMM metrology suites, and cleanroom packaging zones."
                canonicalPath={ROUTES.GALLERY}
                structuredData={buildOrganizationSchema()}
              />
              <GallerySection />
            </>
          }
        />
        <Route
          path={ROUTES.CERTIFICATIONS}
          element={
            <>
              <SeoHead
                title="Certifications & Quality Standards"
                description="AS9100D, ISO 9001:2015, IATF 16949, and NADCAP-compliant precision manufacturing and automated metrology."
                canonicalPath={ROUTES.CERTIFICATIONS}
                structuredData={buildOrganizationSchema()}
              />
              <WhyChooseUsSection />
            </>
          }
        />
        <Route
          path={ROUTES.CONTACT}
          element={
            <>
              <SeoHead
                title="Contact & Request a Quote"
                description="Request a precision CNC quotation or engineering consultation. 24-hour DFM review."
                canonicalPath={ROUTES.CONTACT}
                structuredData={buildOrganizationSchema()}
              />
              <ContactSection />
            </>
          }
        />
        <Route
          path={ROUTES.PRIVACY}
          element={
            <RouteShell
              title="Privacy Policy"
              description="Data governance, NDA confidentiality, and GDPR compliance standards at Vectra Precision."
              canonicalPath={ROUTES.PRIVACY}
            />
          }
        />
        <Route
          path={ROUTES.TERMS}
          element={
            <RouteShell
              title="Terms & Conditions"
              description="Commercial manufacturing terms, quality warranties, and export compliance."
              canonicalPath={ROUTES.TERMS}
            />
          }
        />
        <Route
          path={ROUTES.NOT_FOUND}
          element={
            <RouteShell
              title="Page Not Found"
              description="The requested page could not be found."
              canonicalPath="/404"
              noIndex
            />
          }
        />
      </Route>
    </Routes>
  );
}
