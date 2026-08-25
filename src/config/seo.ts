export const seoConfig = {
  siteName: 'RVR Spray System',
  siteUrl: 'https://rvrspraysystem.com',
  companyName: 'RVR Machinery',
  companyLegalName: 'RVR Machinery Manufacturers Pvt. Ltd.',
  productName: 'RVR Spray System',
  alternateProductName: 'RVR Spray Machine',
  productModel: 'DTFS-2000',
  defaultTitle: 'RVR Spray System | Digital Textile Spray Finishing Machine',
  titleTemplate: '%s | RVR Spray System',
  defaultDescription:
    'RVR Spray System by RVR Machinery is a digital textile spray finishing machine for precise, non-contact chemical application on moving fabric, with 24 independently addressed nozzles and dual-face finishing.',
  keywords: [
    'RVR Spray Machine',
    'RVR Spray System',
    'Digital Textile Spray Finishing System',
    'Textile Spray Machine',
    'Textile Spray System',
    'Textile Spray Finishing Machine',
    'Fabric Spray Machine',
    'Textile Chemical Spray System',
    'Industrial Textile Spray Machine',
    'Fabric Finishing Machine',
  ],
  canonicalUrl: 'https://rvrspraysystem.com/',
  locale: 'en_IN',
  openGraph: {
    type: 'website',
    image: 'https://rvrspraysystem.com/assets/image/machine1.png',
    imageWidth: 1694,
    imageHeight: 929,
    imageAlt: 'RVR Spray System digital textile spray finishing machine',
  },
  twitter: {
    card: 'summary_large_image',
  },
  organization: {
    id: 'https://rvrspraysystem.com/#organization',
    name: 'RVR Machinery',
    legalName: 'RVR Machinery Manufacturers Pvt. Ltd.',
    url: 'https://rvrspraysystem.com/',
    logo: 'https://rvrspraysystem.com/assets/rvr-logo.png',
    email: 'sales@rvrmachinery.com',
    telephone: '+919943319461',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  product: {
    id: 'https://rvrspraysystem.com/#product',
    name: 'RVR Spray System',
    alternateName: 'RVR Spray Machine',
    model: 'DTFS-2000',
    category: 'Digital textile spray finishing machine',
    url: 'https://rvrspraysystem.com/',
    image: 'https://rvrspraysystem.com/assets/image/machine1.png',
  },
} as const;

export function absoluteUrl(pathOrUrl: string): string {
  return new URL(pathOrUrl, `${seoConfig.siteUrl}/`).toString();
}

export function buildTitle(title?: string): string {
  if (!title || title === seoConfig.defaultTitle) return seoConfig.defaultTitle;
  return seoConfig.titleTemplate.replace('%s', title);
}
