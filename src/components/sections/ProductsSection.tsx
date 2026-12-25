import { motion } from 'framer-motion';
import { lazy, Suspense, useMemo, useState } from 'react';
import { ProductCard } from '@/components/cards';
import { BackgroundPattern, Container, SectionHeading } from '@/components/ui';
import { PRODUCT_CATEGORIES, productsCatalog } from '@/data';
import { fadeUpVariants, staggerContainerVariants } from '@/lib';
import type { ProductCategory, ProductItem } from '@/types';
import { cn } from '@/utils';

const InteractiveProductViewer = lazy(
  () => import('@/components/three/InteractiveProductViewer')
);

export function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [active3DProduct, setActive3DProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return productsCatalog;
    }
    return productsCatalog.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative overflow-hidden border-t border-border-subtle bg-surface-primary py-24 sm:py-32"
    >
      <BackgroundPattern variant="grid" className="opacity-30" />

      <Container className="relative z-10 space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionHeading
              id="products-heading"
              eyebrow="Engineered Portfolio"
              title="Mission-Critical Precision Systems"
              description="Certified 5-axis CNC assemblies, thermal housings, and zero-backlash drivetrains built to rigorous international tolerances. Click 3D on any product to inspect interactively."
            />
          </div>

          <div
            role="group"
            aria-label="Filter products by industry category"
            className="flex flex-wrap gap-2"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                  }}
                  className={cn(
                    'min-h-[40px] rounded-lg border px-3.5 py-2 text-[13px] font-semibold tracking-wide transition-all duration-200',
                    isSelected
                      ? 'border-navy-900 bg-navy-900 text-white shadow-precision-sm'
                      : 'border-border-subtle bg-white text-text-secondary hover:border-brand-500/40 hover:text-text-primary'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={selectedCategory}
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProducts.map((product) => (
            <motion.div key={product.id} variants={fadeUpVariants} className="h-full">
              <ProductCard
                product={product}
                onInspect3D={(item) => {
                  setActive3DProduct(item);
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </Container>

      {active3DProduct && (
        <Suspense fallback={null}>
          <InteractiveProductViewer
            product={active3DProduct}
            onClose={() => {
              setActive3DProduct(null);
            }}
          />
        </Suspense>
      )}
    </section>
  );
}

export default ProductsSection;
