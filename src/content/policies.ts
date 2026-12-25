import { CONTACT } from '@/config/site';
import type { Bi } from './types';

// DRAFT policy text from the approved design. Shivanksha Travels must check and finalise it
// (and fill in the cancellation charges) before these pages are indexed.
export type PolicyKey = 'privacy' | 'terms' | 'refund';
export interface Policy {
  title: Bi;
  description: Bi;
  table?: boolean;
  sections: { id: string; title: Bi; text: Bi }[];
}

const s = (id: string, hi: string, en: string, thi: string, ten: string) => ({ id, title: { hi, en }, text: { hi: thi, en: ten } });
const P = CONTACT.phoneDisplay;

export const POLICIES: Record<PolicyKey, Policy> = {
  privacy: {
    title: { hi: 'गोपनीयता नीति', en: 'Privacy policy' },
    description: { hi: 'शिवांक्षा ट्रेवल्स आपकी कौन सी जानकारी लेती है, उसका उपयोग कैसे करती है और आप उसे कैसे हटवा सकते हैं।', en: 'What details Shivanksha Travels collects when you call or WhatsApp us, how we use them and how to have them deleted.' },
    sections: [
      s('collect', 'हम क्या जानकारी लेते हैं', 'What we collect', 'जब आप कॉल या WhatsApp करते हैं, हमें आपका नाम, फ़ोन नंबर और यात्रा की जानकारी मिलती है।', 'When you call or WhatsApp us, we get your name, phone number and trip details.'),
      s('use', 'जानकारी का उपयोग', 'How we use it', 'सिर्फ़ आपकी यात्रा की योजना, होटल और गाड़ी की बुकिंग के लिए।', 'Only to plan your yatra and book hotels and vehicles.'),
      s('share', 'किसके साथ साझा', 'Who we share it with', 'केवल होटल, ड्राइवर और यात्रा पंजीकरण के लिए ज़रूरी जानकारी।', 'Only what hotels, drivers and yatra registration need.'),
      s('keep', 'कितने समय तक', 'How long we keep it', 'यात्रा पूरी होने के बाद ज़रूरत भर के लिए।', 'As long as needed after your yatra.'),
      s('rights', 'आपके अधिकार', 'Your rights', 'आप कभी भी अपनी जानकारी हटाने को कह सकते हैं।', 'You can ask us to delete your details at any time.'),
      s('contact', 'संपर्क', 'Contact us', `सवाल हों तो ${P} पर कॉल करें।`, `For questions, call ${P}.`),
    ],
  },
  terms: {
    title: { hi: 'नियम और शर्तें', en: 'Terms and conditions' },
    description: { hi: 'शिवांक्षा ट्रेवल्स के साथ यात्रा बुकिंग, भुगतान, पहचान पत्र, स्वास्थ्य और कार्यक्रम में बदलाव के नियम।', en: 'Booking, payment, ID, health and itinerary-change terms for yatras booked with Shivanksha Travels.' },
    sections: [
      s('booking', 'बुकिंग', 'Booking', 'बुकिंग के लिए प्रति व्यक्ति ₹3,000 अग्रिम।', 'An advance of ₹3,000 per person confirms the booking.'),
      s('payment', 'भुगतान', 'Payment', 'बाकी राशि यात्रा शुरू होने से पहले।', 'The balance is paid before the yatra starts.'),
      s('id', 'पहचान पत्र और पंजीकरण', 'ID and registration', 'हर यात्री के पास सरकारी पहचान पत्र और चार धाम पंजीकरण ज़रूरी।', 'Every yatri needs a government ID and Char Dham registration.'),
      s('health', 'स्वास्थ्य', 'Health', 'ऊँचाई वाली यात्रा से पहले डॉक्टर की सलाह लें।', 'Check with your doctor before a high-altitude yatra.'),
      s('changes', 'कार्यक्रम में बदलाव', 'Changes to the plan', 'मौसम या सड़क की स्थिति से कार्यक्रम बदल सकता है।', 'Weather or road conditions can change the plan.'),
      s('hotel', 'होटल', 'Hotels', 'बताए गए या उसी स्तर के होटल।', 'The named hotels or ones of the same standard.'),
      s('conduct', 'यात्रा में आचरण', 'Conduct', 'सभी यात्रियों और स्थानीय लोगों का सम्मान।', 'Respect for all yatris and local people.'),
      s('law', 'क़ानून', 'Governing law', 'देहरादून, उत्तराखंड के न्यायालय।', 'Courts of Dehradun, Uttarakhand.'),
    ],
  },
  refund: {
    title: { hi: 'रद्द करने और रिफ़ंड की नीति', en: 'Cancellation and refund policy' },
    description: { hi: 'शिवांक्षा ट्रेवल्स की यात्रा रद्द करने, रिफ़ंड, मौसम या सरकारी रोक और हेलिकॉप्टर टिकट की नीति।', en: 'How to cancel a Shivanksha Travels yatra, cancellation charges, refunds, weather closures and helicopter tickets.' },
    table: true,
    sections: [
      s('how', 'कैसे रद्द करें', 'How to cancel', 'WhatsApp या कॉल पर बताइए, हम लिखित पुष्टि भेजेंगे।', 'Tell us on WhatsApp or by phone and we will confirm in writing.'),
      s('when', 'रिफ़ंड कब मिलेगा', 'When the refund comes', 'पुष्टि के बाद तय दिनों में आपके खाते में।', 'To your account within a set number of days after confirmation.'),
      s('weather', 'मौसम या सरकारी रोक', 'Weather or government closures', 'ऐसी स्थिति में हम दूसरी तारीख़ या रिफ़ंड देंगे।', 'In such cases we offer another date or a refund.'),
      s('heli', 'हेलिकॉप्टर टिकट', 'Helicopter tickets', 'हेलिकॉप्टर कंपनी की अपनी नीति लागू होती है।', 'The helicopter operator’s own policy applies.'),
      s('contact', 'संपर्क', 'Contact us', `कोई सवाल हो तो ${P} पर कॉल करें।`, `For any question, call ${P}.`),
    ],
  },
};

// Set to true once Shivanksha has confirmed the wording; until then the pages are noindex.
export const POLICIES_CONFIRMED = false;
