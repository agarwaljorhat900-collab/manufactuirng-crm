import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/config';
import { defaultSeoMetadata } from '@/seo';
import type { SeoMetadata } from '@/types';

type SeoHeadProps = Partial<SeoMetadata>;

export function SeoHead({
  title,
  description = defaultSeoMetadata.description,
  canonicalPath = defaultSeoMetadata.canonicalPath,
  ogImage = defaultSeoMetadata.ogImage,
  ogType = defaultSeoMetadata.ogType,
  noIndex = false,
  keywords = defaultSeoMetadata.keywords,
  structuredData,
}: SeoHeadProps) {
  const resolvedTitle = title ? `${title} | ${siteConfig.name}` : defaultSeoMetadata.title;
  const canonicalUrl = canonicalPath ? `${siteConfig.url}${canonicalPath}` : siteConfig.url;

  return (
    <Helmet>
      <title>{resolvedTitle}</title>
      <meta name="description" content={description} />
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      <link rel="canonical" href={canonicalUrl} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType ?? 'website'} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={siteConfig.name} />
      {ogImage && <meta property="og:image" content={ogImage} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
}
