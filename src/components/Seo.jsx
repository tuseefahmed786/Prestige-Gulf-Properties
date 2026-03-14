import { Helmet } from 'react-helmet-async';

function Seo({ title, description, path = '/', image }) {
  const siteName = 'Prestige Gulf Properties';
  const baseUrl = 'https://prestige-gulf-properties.ae';
  const fullTitle = `${title} | ${siteName}`;
  const canonical = `${baseUrl}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}
    </Helmet>
  );
}

export default Seo;
