import Head from 'next/head';
import site from '../data/site';

// Per-page metadata: title, description, canonical URL, Open Graph, X/Twitter,
// and optional JSON-LD. Renders nothing visible.
export default function Seo({ title, description, path = '/', jsonLd, noindex = false }) {
  const url = path === '/' ? `${site.url}/` : `${site.url}${path}`;
  const image = `${site.url}${site.ogImage}`;
  const imageAlt = `${site.name}, ${site.role}: ${site.brandMessage}`;

  return (
    <Head>
      <title>{title}</title>
      <meta key="description" name="description" content={description} />
      <link key="canonical" rel="canonical" href={url} />
      {noindex && <meta key="robots" name="robots" content="noindex, nofollow" />}

      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:site_name" property="og:site_name" content={site.name} />
      <meta key="og:locale" property="og:locale" content="en_US" />
      <meta key="og:url" property="og:url" content={url} />
      <meta key="og:title" property="og:title" content={title} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:image" property="og:image" content={image} />
      <meta key="og:image:width" property="og:image:width" content="1200" />
      <meta key="og:image:height" property="og:image:height" content="630" />
      <meta key="og:image:alt" property="og:image:alt" content={imageAlt} />

      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:site" name="twitter:site" content="@JeffAlmanzar" />
      <meta key="twitter:creator" name="twitter:creator" content="@JeffAlmanzar" />
      <meta key="twitter:title" name="twitter:title" content={title} />
      <meta key="twitter:description" name="twitter:description" content={description} />
      <meta key="twitter:image" name="twitter:image" content={image} />
      <meta key="twitter:image:alt" name="twitter:image:alt" content={imageAlt} />

      {jsonLd && (
        <script
          key="jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </Head>
  );
}
