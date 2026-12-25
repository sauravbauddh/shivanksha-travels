// One place for business facts used across the site, metadata and structured data.
// Phone and GSTIN come from the approved design and the Chopta-Auli itinerary.
export const SITE_URL = 'https://www.shivankshatravels.in';
export const SITE_NAME = 'Shivanksha Travels';

export const CONTACT = {
  phoneDisplay: '86799 22452',
  phoneE164: '+918679922452',
  whatsapp: '918679922452',
  email: 'shivankshatravels@gmail.com',
  hours: { hi: 'सुबह 8 से रात 9 बजे तक, हफ़्ते के सातों दिन।', en: '8 am to 9 pm, all seven days.' },
  openingHours: 'Mo-Su 08:00-21:00',
  address: {
    street: 'Shanti Marg, Haripur Kalan',
    city: 'Dehradun',
    region: 'Uttarakhand',
    postalCode: '249205',
    country: 'IN',
  },
  gstin: '05CDUPD2306K1ZK',
  instagram: 'https://www.instagram.com/shivanksha_travels/',
  facebook: 'https://www.facebook.com/profile.php?id=61587391538671',
  // Google Business Profile listing (Saurav, 25 Dec 2026).
  mapsUrl: 'https://maps.app.goo.gl/QX6ifbPnFctoSbX66',
} as const;

export const TEL_HREF = `tel:${CONTACT.phoneE164}`;
export const WA_HREF = `https://wa.me/${CONTACT.whatsapp}`;
export const waLink = (message: string) => `${WA_HREF}?text=${encodeURIComponent(message)}`;

// Prices stay hidden until Shivanksha confirms 2027 rates.
export const SHOW_PRICE = false;
