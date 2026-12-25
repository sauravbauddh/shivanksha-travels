import { CONTACT, SITE_NAME, SITE_URL } from '@/config/site';

/** Render one or more JSON-LD objects. `<` is escaped so text can't close the script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export const travelAgencyLd = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': `${SITE_URL}/#agency`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/photos/kedarnath-rain.jpg`,
  telephone: CONTACT.phoneE164,
  email: CONTACT.email,
  taxID: CONTACT.gstin,
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT.address.street,
    addressLocality: CONTACT.address.city,
    addressRegion: CONTACT.address.region,
    postalCode: CONTACT.address.postalCode,
    addressCountry: CONTACT.address.country,
  },
  areaServed: ['Uttarakhand', 'Himachal Pradesh'],
  openingHours: CONTACT.openingHours,
  sameAs: [CONTACT.instagram, CONTACT.facebook],
};
