import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, image, url, type = "website", price, currency }) => {
  const brandName = "Romshaf";
  const siteName = "Romshaf Multipurpose Venture";
  const fullTitle = `${title} | ${brandName}`;
  const siteUrl = "https://romshaf.com"; 
  const currentUrl = url ? `${siteUrl}${url}` : window.location.href;
  const siteDescription = description || "The ultimate sanctuary for premium artifacts and multipurpose luxury services.";
  const siteImage = image || `${siteUrl}/og-image.jpg`;

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        "name": brandName,
        "url": siteUrl,
        "logo": `${siteUrl}/logo.png`,
        "sameAs": [
          "https://twitter.com/romshaf",
          "https://linkedin.com/company/romshaf"
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        "url": siteUrl,
        "name": brandName,
        "publisher": { "@id": `${siteUrl}/#organization` },
        "alternateName": ["Romshaf Venture", "Romshaf.com"]
      }
    ]
  };

  // If this is a product page, add Product Schema
  if (type === 'product') {
    schemaMarkup["@graph"].push({
      "@type": "Product",
      "name": title,
      "image": siteImage,
      "description": siteDescription,
      "brand": { "@type": "Brand", "name": brandName },
      "offers": {
        "@type": "Offer",
        "url": currentUrl,
        "priceCurrency": currency || "NGN",
        "price": price || "0",
        "availability": "https://schema.org/InStock"
      }
    });
  }

  return (
    <Helmet>
      {/* Brand Identification */}
      <title>{fullTitle}</title>
      <meta name="description" content={siteDescription} />
      <meta name="application-name" content={brandName} />
      <meta name="apple-mobile-web-app-title" content={brandName} />
      
      {/* Essential Social Tags */}
      <meta property="og:site_name" content={brandName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:image" content={siteImage} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content={type} />

      {/* LinkedIn & Meta Optimizations */}
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      
      {/* X / Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={siteImage} />

      {/* AI & Robots */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow, max-image-preview:large" />

      {/* Browser Theme */}
      <meta name="theme-color" content="#050505" />

      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>
    </Helmet>
  );
};

export default SEO;