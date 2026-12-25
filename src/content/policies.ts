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
    description: { hi: 'शिवांक्षा ट्रेवल्स के साथ यात्रा बुकिंग, अग्रिम राशि, पहचान पत्र, पंजीकरण, होटल, गाड़ी और कार्यक्रम में बदलाव के नियम।', en: 'Booking, advance, ID, Char Dham registration, hotel, vehicle and itinerary-change terms for yatras booked with Shivanksha Travels.' },
    sections: [
      s('booking', 'बुकिंग और अग्रिम राशि', 'Booking and advance', 'अग्रिम राशि मिलने और हमारी पुष्टि के बाद ही बुकिंग पक्की होती है। अग्रिम राशि हर पैकेज के लिए अलग होती है, हम WhatsApp पर बताते हैं। अग्रिम राशि वापस नहीं होती।', 'Your booking is confirmed once we receive and accept the advance. The advance depends on the package, and we tell you the amount on WhatsApp. The advance is non-refundable.'),
      s('payment', 'बाकी भुगतान', 'Balance payment', 'बाकी राशि कब देनी है, यह आपकी यात्रा योजना में लिखा होता है।', 'When the balance is due is written in your yatra plan.'),
      s('registration', 'चार धाम पंजीकरण', 'Char Dham registration', 'हर यात्री का चार धाम पंजीकरण हम ख़ुद करते हैं। इसके लिए हमें हर यात्री का पहचान पत्र चाहिए।', 'We do the Char Dham registration for every yatri. For this we need each yatri’s ID.'),
      s('id', 'पहचान पत्र', 'Photo ID', 'हर यात्री अपना असली फ़ोटो पहचान पत्र साथ रखें: वोटर आईडी, ड्राइविंग लाइसेंस, या पासपोर्ट और वीज़ा। इसके बिना होटल चेक-इन मना कर सकते हैं।', 'Every yatri must carry an original photo ID: voter ID, a current driving licence, or passport and visa together. Hotels can refuse check-in without it.'),
      s('health', 'स्वास्थ्य', 'Health', 'लंबी पहाड़ी यात्रा, ट्रेक और ऊँचाई के लिए यात्री स्वस्थ होने चाहिए। कोई बीमारी या एलर्जी हो तो बुकिंग से पहले बताएँ।', 'Yatris must be medically fit for long hill drives, treks and high altitude. Tell us about any illness or allergy before booking.'),
      s('changes', 'कार्यक्रम में बदलाव', 'Changes to the plan', 'मौसम या सड़क बंद होने से रास्ता बदल सकता है। रास्ता बदलने पर कीमत बदल सकती है। कोई भी अतिरिक्त ख़र्च, जैसे लोकल 4x4 गाड़ी, यात्री देते हैं, और हम पहले बताते हैं।', 'Weather or road closures can change the route, and a changed route may change the price. Any extra cost, such as a local 4x4, is paid by the yatri, and we tell you first.'),
      s('hotel', 'होटल', 'Hotels', 'होटल या गाड़ी उपलब्ध न हो तो हम उसी स्तर का दूसरा देते हैं और WhatsApp या कॉल पर बताते हैं। चेक-इन आम तौर पर दोपहर 2 बजे और चेक-आउट सुबह 11 बजे।', 'If a hotel or vehicle is not available, we give a similar one and tell you on WhatsApp or call. Check-in is generally at 2 PM and check-out at 11 AM.'),
      s('vehicle', 'गाड़ी', 'Vehicle', 'गाड़ी यात्रा योजना में लिखी जगहों के लिए है। ड्राइवर का सामान्य दिन 12 घंटे का होता है। कुछ पहाड़ी इलाक़ों में सूर्यास्त के बाद गाड़ी चलाना मना है।', 'The vehicle is for the places in your yatra plan. A driver’s normal day is 12 hours. In some hill areas, driving after sunset is not allowed.'),
      s('responsibility', 'ज़िम्मेदारी', 'Responsibility', 'मौसम, प्राकृतिक आपदा, हड़ताल, सरकारी आदेश या गाड़ी ख़राब होने से हुई देरी या ख़र्च के लिए कंपनी ज़िम्मेदार नहीं है। अपना सामान गाड़ी या होटल छोड़ने से पहले जाँच लें।', 'The company is not responsible for delays or extra costs from weather, natural disasters, strikes, government orders or vehicle breakdown. Please check your belongings before leaving the vehicle or hotel.'),
      s('law', 'क़ानून', 'Governing law', 'केवल देहरादून, उत्तराखंड, भारत के न्यायालयों का अधिकार क्षेत्र होगा।', 'Only the courts of Dehradun, Uttarakhand, India have jurisdiction.'),
    ],
  },
  refund: {
    title: { hi: 'रद्द करने और रिफ़ंड की नीति', en: 'Cancellation and refund policy' },
    description: { hi: 'शिवांक्षा ट्रेवल्स की रद्द करने और रिफ़ंड की नीति: अग्रिम राशि वापस नहीं होती, मौसम, सड़क बंद या बिना उपयोग की सेवाओं पर रिफ़ंड नहीं।', en: 'Shivanksha Travels cancellation and refund policy: the advance is non-refundable, and there is no refund for weather, road closures or unused services.' },
    sections: [
      s('advance', 'अग्रिम राशि', 'Advance', 'अग्रिम राशि किसी भी स्थिति में वापस नहीं होती।', 'The advance is non-refundable.'),
      s('confirm', 'बुकिंग की पुष्टि', 'Until the booking is confirmed', 'जब तक पूरी अग्रिम राशि नहीं मिलती और हम उसकी पुष्टि नहीं करते, कंपनी कोई भी सेवा बिना रिफ़ंड के रद्द कर सकती है।', 'Until the full advance is received and accepted, the company may cancel any service without refund.'),
      s('beyond', 'हमारे बस से बाहर की स्थितियाँ', 'Reasons beyond our control', 'ख़राब मौसम, बर्फ़, भूस्खलन, सड़क बंद, प्राकृतिक आपदा, दुर्घटना, हड़ताल, सरकारी आदेश, अशांति, या फ़्लाइट, ट्रेन, बस, होटल की समस्या पर कोई रद्दीकरण या रिफ़ंड नहीं।', 'There is no cancellation or refund for reasons beyond our control: bad weather, snow, landslides, roadblocks, natural disasters, accidents, strikes, government orders, unrest, or problems with flights, trains, buses or hotels.'),
      s('unused', 'बिना उपयोग की सेवाएँ', 'Unused services', 'जो जगह कवर न हो, कम दिन ठहरना, या कोई सेवा उपयोग न करने पर रिफ़ंड नहीं।', 'There is no refund for a place not covered, a shorter stay or unused services.'),
      s('full', 'पूरा भुगतान करने के बाद रद्द करना', 'Cancelling after full payment', 'पूरा भुगतान करने के बाद यात्रा रद्द करनी हो तो हमसे संपर्क करें। हम आपसे बात करके राशि का निपटारा करेंगे। अग्रिम राशि वापस नहीं होती।', 'If you cancel after paying in full, contact us and we will settle the amount with you. The advance is not refunded.'),
      s('how', 'कैसे बताएँ', 'How to tell us', 'यात्रा रद्द करनी हो तो WhatsApp या कॉल पर बताइए।', 'To cancel, tell us on WhatsApp or by phone.'),
      s('contact', 'संपर्क', 'Contact us', `कोई सवाल हो तो ${P} पर कॉल करें।`, `For any question, call ${P}.`),
    ],
  },
};

// Set to true once Shivanksha has confirmed the wording; until then the pages are noindex.
export const POLICIES_CONFIRMED = false;
