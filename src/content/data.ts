// Content from the approved website design (Creatives Handler, 25 Dec 2026).
// Destination guides, gallery captions and photo credits are bilingual and live in code;
// packages, reviews and contact details come from Sanity.
import type { Bi, DestinationGuide, GalleryPhoto, PhotoCredit, WhyItem, Category } from './types';

export const DESTINATIONS: DestinationGuide[] = [
  {
    "slug": "yamunotri",
    "cat": "chardham",
    "img": "yamunotri",
    "more": [
      "yamunotri-glacier"
    ],
    "name": {
      "hi": "यमुनोत्री",
      "en": "Yamunotri"
    },
    "alt": "Yamunotri temple beside the Yamuna",
    "sub": {
      "hi": "माँ यमुना का उद्गम",
      "en": "Source of the Yamuna"
    },
    "about": {
      "hi": "चार धाम यात्रा का पहला पड़ाव। 3,293 मीटर की ऊँचाई पर माँ यमुना का मंदिर, जानकी चट्टी से लगभग 6 किमी की पैदल चढ़ाई। मंदिर के पास सूर्य कुंड के गर्म जल में चावल पकाकर प्रसाद चढ़ाया जाता है।",
      "en": "The first stop of the Char Dham Yatra. Maa Yamuna’s temple stands at 3,293 m, about a 6 km walk up from Janki Chatti. Rice cooked in the hot water of Surya Kund near the temple is offered as prasad."
    },
    "best": {
      "hi": "मई से जून और सितंबर से अक्टूबर। कपाट अक्षय तृतीया पर खुलते हैं और दिवाली के बाद बंद होते हैं।",
      "en": "May to June and September to October. The temple opens on Akshaya Tritiya and closes after Diwali."
    },
    "reach": {
      "hi": "हरिद्वार या देहरादून से बड़कोट होकर जानकी चट्टी तक सड़क, फिर 6 किमी पैदल, घोड़ा या पालकी।",
      "en": "By road from Haridwar or Dehradun via Barkot to Janki Chatti, then 6 km on foot, pony or palki."
    },
    "carry": {
      "hi": "गरम कपड़े, रेनकोट, अच्छे जूते, ज़रूरी दवाइयाँ और पहचान पत्र।",
      "en": "Warm clothes, a raincoat, good walking shoes, your medicines and an ID card."
    }
  },
  {
    "slug": "gangotri",
    "cat": "chardham",
    "img": "gangotri",
    "more": [
      "gangotri-2"
    ],
    "name": {
      "hi": "गंगोत्री",
      "en": "Gangotri"
    },
    "alt": "Gangotri temple",
    "sub": {
      "hi": "माँ गंगा का धाम",
      "en": "Abode of Maa Ganga"
    },
    "about": {
      "hi": "भागीरथी के किनारे 3,100 मीटर पर माँ गंगा का सफ़ेद संगमरमर का मंदिर। यहीं राजा भगीरथ ने तप किया था। मंदिर तक सीधी सड़क जाती है, इसलिए बुज़ुर्गों के लिए भी आसान दर्शन।",
      "en": "Maa Ganga’s white marble temple on the Bhagirathi at 3,100 m, where King Bhagirath is said to have meditated. A road goes right up to the temple, so darshan is easy for elders too."
    },
    "best": {
      "hi": "मई से जून और सितंबर से अक्टूबर।",
      "en": "May to June and September to October."
    },
    "reach": {
      "hi": "उत्तरकाशी से लगभग 100 किमी सड़क मार्ग। हमारी गाड़ी मंदिर के पास तक जाती है।",
      "en": "About 100 km by road from Uttarkashi. Our vehicle goes close to the temple."
    },
    "carry": {
      "hi": "गरम कपड़े, गंगाजल के लिए बर्तन, आरामदायक जूते।",
      "en": "Warm clothes, a container for Gangajal, comfortable shoes."
    }
  },
  {
    "slug": "kedarnath",
    "cat": "chardham",
    "img": "kedarnath-rain",
    "more": [
      "kedarnath-front",
      "kedarnath-peaks",
      "chandrashila"
    ],
    "name": {
      "hi": "केदारनाथ",
      "en": "Kedarnath"
    },
    "alt": "Kedarnath temple with snow peaks behind",
    "sub": {
      "hi": "बाबा केदार, ज्योतिर्लिंग",
      "en": "Baba Kedar, a Jyotirlinga"
    },
    "about": {
      "hi": "मंदाकिनी के किनारे 3,583 मीटर पर बाबा केदार का प्राचीन पत्थर का मंदिर, बारह ज्योतिर्लिंगों में से एक। पीछे बर्फ़ से ढकी केदार चोटियाँ। गौरीकुंड से 16 किमी पैदल, घोड़ा, पालकी या हेलिकॉप्टर से।",
      "en": "Baba Kedar’s ancient stone temple on the Mandakini at 3,583 m, one of the twelve Jyotirlingas, with the snow-covered Kedar peaks behind it. Reached from Gaurikund by a 16 km walk, pony, palki or helicopter."
    },
    "best": {
      "hi": "मई से जून और सितंबर से अक्टूबर। सुबह जल्दी चढ़ाई शुरू करें।",
      "en": "May to June and September to October. Start the walk early in the morning."
    },
    "reach": {
      "hi": "हरिद्वार से गुप्तकाशी और सोनप्रयाग तक सड़क, फिर गौरीकुंड से पैदल मार्ग। हेलिकॉप्टर फाटा या गुप्तकाशी से।",
      "en": "By road from Haridwar to Guptkashi and Sonprayag, then the footpath from Gaurikund. Helicopters fly from Phata or Guptkashi."
    },
    "carry": {
      "hi": "गरम जैकेट, दस्ताने, रेनकोट, छड़ी, ऊर्जा के लिए सूखे मेवे, और डॉक्टर की सलाह से दवाइयाँ।",
      "en": "A warm jacket, gloves, raincoat, walking stick, dry fruits for energy, and medicines as your doctor advises."
    }
  },
  {
    "slug": "badrinath",
    "cat": "chardham",
    "img": "badrinath",
    "more": [
      "badrinath-morning"
    ],
    "name": {
      "hi": "बद्रीनाथ",
      "en": "Badrinath"
    },
    "alt": "Colourful Badrinath temple",
    "sub": {
      "hi": "भगवान बद्री विशाल",
      "en": "Lord Badri Vishal"
    },
    "about": {
      "hi": "अलकनंदा के किनारे नर और नारायण पर्वतों के बीच भगवान विष्णु का रंग-बिरंगा मंदिर। स्नान के लिए तप्त कुंड, और पास ही भारत का पहला गाँव माणा।",
      "en": "Lord Vishnu’s colourful temple on the Alaknanda, between the Nar and Narayan mountains. Tapt Kund for a holy bath, and Mana, India’s first village, close by."
    },
    "best": {
      "hi": "मई से जून और सितंबर से अक्टूबर।",
      "en": "May to June and September to October."
    },
    "reach": {
      "hi": "जोशीमठ होकर सीधी सड़क, गाड़ी मंदिर के पास तक।",
      "en": "A road all the way via Joshimath, the vehicle goes close to the temple."
    },
    "carry": {
      "hi": "गरम कपड़े, तप्त कुंड स्नान के लिए एक जोड़ी कपड़े।",
      "en": "Warm clothes, and a change of clothes for the Tapt Kund bath."
    }
  },
  {
    "slug": "tungnath",
    "cat": "uk",
    "img": "tungnath",
    "more": [
      "himalaya-sunset"
    ],
    "name": {
      "hi": "तुंगनाथ",
      "en": "Tungnath"
    },
    "alt": "Tungnath stone temple",
    "sub": {
      "hi": "सबसे ऊँचा शिव मंदिर",
      "en": "Highest Shiva temple"
    },
    "about": {
      "hi": "पंच केदार में से एक, 3,680 मीटर पर दुनिया का सबसे ऊँचा शिव मंदिर। चोपता से लगभग 3.5 किमी की चढ़ाई, और आगे चंद्रशिला से हिमालय का पूरा नज़ारा।",
      "en": "One of the Panch Kedar and the highest Shiva temple in the world at 3,680 m. About a 3.5 km climb from Chopta, and a full Himalayan view from Chandrashila above."
    },
    "best": {
      "hi": "अप्रैल से जून और सितंबर से नवंबर।",
      "en": "April to June and September to November."
    },
    "reach": {
      "hi": "ऋषिकेश से उखीमठ होकर चोपता तक सड़क, फिर पैदल।",
      "en": "By road from Rishikesh via Ukhimath to Chopta, then on foot."
    },
    "carry": {
      "hi": "गरम कपड़े, टॉर्च, अच्छे जूते।",
      "en": "Warm clothes, a torch, good shoes."
    }
  },
  {
    "slug": "chopta",
    "cat": "uk",
    "img": "chopta",
    "more": [
      "chandrashila"
    ],
    "name": {
      "hi": "चोपता",
      "en": "Chopta"
    },
    "alt": "Green meadows of Chopta",
    "sub": {
      "hi": "हरे बुग्यालों की वादी",
      "en": "Valley of green meadows"
    },
    "about": {
      "hi": "2,680 मीटर पर घने जंगल और खुले बुग्याल। तुंगनाथ और चंद्रशिला की यात्रा यहीं से शुरू होती है। सर्दियों में बर्फ़ और गर्मियों में हरियाली।",
      "en": "Thick forest and open meadows at 2,680 m, where the walk to Tungnath and Chandrashila begins. Snow in winter, green all summer."
    },
    "best": {
      "hi": "पूरे साल, बर्फ़ के लिए दिसंबर से फ़रवरी।",
      "en": "All year, December to February for snow."
    },
    "reach": {
      "hi": "ऋषिकेश से लगभग 200 किमी सड़क मार्ग।",
      "en": "About 200 km by road from Rishikesh."
    },
    "carry": {
      "hi": "गरम कपड़े, सर्दियों में बर्फ़ वाले जूते।",
      "en": "Warm clothes, snow boots in winter."
    }
  },
  {
    "slug": "auli",
    "cat": "uk",
    "img": "auli",
    "more": [
      "kuari-pass"
    ],
    "name": {
      "hi": "औली",
      "en": "Auli"
    },
    "alt": "Himalayan peaks seen from Auli",
    "sub": {
      "hi": "नंदा देवी के सामने",
      "en": "Facing Nanda Devi"
    },
    "about": {
      "hi": "जोशीमठ के ऊपर 2,800 मीटर पर ढलानें, जहाँ से नंदा देवी और आसपास की चोटियाँ सामने दिखती हैं। सर्दियों में स्कीइंग, बाकी साल हरी घास और कुआरी पास जैसे रास्ते।",
      "en": "Slopes at 2,800 m above Joshimath with Nanda Devi and its neighbours in full view. Skiing in winter, green slopes and walks like Kuari Pass the rest of the year."
    },
    "best": {
      "hi": "बर्फ़ के लिए दिसंबर से मार्च, हरियाली के लिए अप्रैल से जून।",
      "en": "December to March for snow, April to June for green slopes."
    },
    "reach": {
      "hi": "जोशीमठ तक सड़क, फिर रोपवे या गाड़ी से औली।",
      "en": "By road to Joshimath, then ropeway or car up to Auli."
    },
    "carry": {
      "hi": "भारी गरम कपड़े, धूप का चश्मा, सनस्क्रीन।",
      "en": "Heavy woollens, sunglasses, sunscreen."
    }
  },
  {
    "slug": "haridwar",
    "cat": "uk",
    "img": "aarti",
    "more": [
      "haridwar"
    ],
    "name": {
      "hi": "हरिद्वार",
      "en": "Haridwar"
    },
    "alt": "Evening Ganga aarti at Har Ki Pauri",
    "sub": {
      "hi": "हर की पौड़ी, गंगा आरती",
      "en": "Har Ki Pauri, Ganga aarti"
    },
    "about": {
      "hi": "जहाँ गंगा पहाड़ों से मैदान में आती है। हर शाम हर की पौड़ी पर दीयों से भरी गंगा आरती। हमारी ज़्यादातर यात्राएँ यहीं से शुरू होती हैं।",
      "en": "Where the Ganga leaves the hills for the plains. Every evening the ghats of Har Ki Pauri fill with lamps for the Ganga aarti. Most of our yatras start here."
    },
    "best": {
      "hi": "पूरे साल।",
      "en": "All year."
    },
    "reach": {
      "hi": "रेल से सीधे हरिद्वार जंक्शन, या देहरादून हवाई अड्डे से लगभग 40 किमी।",
      "en": "By train to Haridwar Junction, or about 40 km from Dehradun airport."
    },
    "carry": {
      "hi": "आरती के लिए जल्दी पहुँचें, अपना सामान अपने पास रखें।",
      "en": "Reach early for the aarti and keep your bags with you."
    }
  },
  {
    "slug": "rishikesh",
    "cat": "uk",
    "img": "rishikesh",
    "more": [
      "devprayag"
    ],
    "name": {
      "hi": "ऋषिकेश",
      "en": "Rishikesh"
    },
    "alt": "Rishikesh temples by the Ganga",
    "sub": {
      "hi": "योग नगरी",
      "en": "Yoga capital"
    },
    "about": {
      "hi": "गंगा के दोनों ओर आश्रम, मंदिर और झूला पुल। त्रिवेणी घाट की आरती और शांत घाट। यहीं से पहाड़ों का रास्ता शुरू होता है।",
      "en": "Ashrams, temples and hanging bridges on both banks of the Ganga, with the aarti at Triveni Ghat and quiet ghats. The road into the hills begins here."
    },
    "best": {
      "hi": "पूरे साल।",
      "en": "All year."
    },
    "reach": {
      "hi": "हरिद्वार से 25 किमी, देहरादून हवाई अड्डे से 20 किमी।",
      "en": "25 km from Haridwar, 20 km from Dehradun airport."
    },
    "carry": {
      "hi": "हल्के कपड़े, घाट के लिए चप्पल।",
      "en": "Light clothes, sandals for the ghats."
    }
  },
  {
    "slug": "devprayag",
    "cat": "uk",
    "img": "devprayag",
    "more": [
      "rudraprayag"
    ],
    "name": {
      "hi": "देवप्रयाग",
      "en": "Devprayag"
    },
    "alt": "Confluence of Alaknanda and Bhagirathi at Devprayag",
    "sub": {
      "hi": "जहाँ गंगा बनती है",
      "en": "Where the Ganga is born"
    },
    "about": {
      "hi": "अलकनंदा और भागीरथी का संगम, यहीं से दोनों मिलकर गंगा कहलाती हैं। केदारनाथ और बद्रीनाथ के रास्ते में रुककर दर्शन करने की जगह।",
      "en": "The meeting of the Alaknanda and the Bhagirathi, which flow on together as the Ganga. A stop for darshan on the way to Kedarnath and Badrinath."
    },
    "best": {
      "hi": "पूरे साल।",
      "en": "All year."
    },
    "reach": {
      "hi": "ऋषिकेश से लगभग 70 किमी, बद्रीनाथ मार्ग पर।",
      "en": "About 70 km from Rishikesh on the Badrinath road."
    },
    "carry": {
      "hi": "संगम की सीढ़ियों के लिए अच्छे जूते।",
      "en": "Good shoes for the steps down to the sangam."
    }
  },
  {
    "slug": "valley-of-flowers",
    "cat": "uk",
    "img": "valley-flowers",
    "more": [],
    "name": {
      "hi": "फूलों की घाटी",
      "en": "Valley of Flowers"
    },
    "alt": "Valley of Flowers under clouds",
    "sub": {
      "hi": "यूनेस्को विश्व धरोहर",
      "en": "UNESCO World Heritage"
    },
    "about": {
      "hi": "3,600 मीटर पर सैकड़ों तरह के जंगली फूलों से भरी घाटी, नंदा देवी नेशनल पार्क का हिस्सा। पास ही हेमकुंड साहिब।",
      "en": "A valley at 3,600 m full of hundreds of kinds of wild flowers, part of the Nanda Devi National Park, with Hemkund Sahib close by."
    },
    "best": {
      "hi": "जुलाई और अगस्त में सबसे ज़्यादा फूल। घाटी जून से अक्टूबर खुली रहती है।",
      "en": "July and August for the most flowers. The valley is open June to October."
    },
    "reach": {
      "hi": "गोविंदघाट तक सड़क, फिर घांघरिया तक पैदल।",
      "en": "By road to Govindghat, then on foot to Ghangaria."
    },
    "carry": {
      "hi": "रेनकोट, पानी की बोतल, अच्छे जूते।",
      "en": "A raincoat, water bottle, good shoes."
    }
  },
  {
    "slug": "manali",
    "cat": "hp",
    "img": "hadimba",
    "more": [
      "solang"
    ],
    "name": {
      "hi": "मनाली",
      "en": "Manali"
    },
    "alt": "Wooden Hadimba temple in a cedar forest",
    "sub": {
      "hi": "हिडिम्बा मंदिर, सोलांग",
      "en": "Hadimba temple, Solang"
    },
    "about": {
      "hi": "देवदार के जंगल में लकड़ी का हिडिम्बा देवी मंदिर, और पास ही बर्फ़ से भरी सोलांग घाटी। परिवारों के लिए हिमाचल की सबसे पसंदीदा जगह।",
      "en": "The wooden Hadimba Devi temple in a cedar forest, with the snowy Solang valley close by. Himachal’s favourite family destination."
    },
    "best": {
      "hi": "बर्फ़ के लिए दिसंबर से फ़रवरी, ठंडक के लिए मार्च से जून।",
      "en": "December to February for snow, March to June for cool weather."
    },
    "reach": {
      "hi": "दिल्ली या चंडीगढ़ से सड़क मार्ग।",
      "en": "By road from Delhi or Chandigarh."
    },
    "carry": {
      "hi": "भारी गरम कपड़े, बर्फ़ के लिए जूते।",
      "en": "Heavy woollens, boots for the snow."
    }
  }
];

export const DESTINATION_CATEGORIES: Category[] = [
  {
    "id": "all",
    "label": {
      "hi": "सभी",
      "en": "All"
    }
  },
  {
    "id": "chardham",
    "label": {
      "hi": "चार धाम",
      "en": "Char Dham"
    }
  },
  {
    "id": "uk",
    "label": {
      "hi": "उत्तराखंड",
      "en": "Uttarakhand"
    }
  },
  {
    "id": "hp",
    "label": {
      "hi": "हिमाचल",
      "en": "Himachal"
    }
  }
];

export const GALLERY: GalleryPhoto[] = [
  {"photo": "yatris-kedarnath", "cat": "groups", "caption": {"hi": "केदारनाथ मंदिर के सामने हमारे यात्री", "en": "Our yatris in front of Kedarnath temple"}},
  {"photo": "yatris-selfie", "cat": "groups", "caption": {"hi": "यात्रा शुरू होने से पहले हमारे यात्रियों की सेल्फ़ी", "en": "A yatri’s selfie with the group before the yatra"}},
  {"photo": "yatris-family-van", "cat": "groups", "caption": {"hi": "अपनी गाड़ी के साथ शिवांक्षा ट्रेवल्स का बैनर लिए यात्री परिवार", "en": "A yatri family with the Shivanksha Travels banner by their van"}},
  {"photo": "yatris-tourist-van", "cat": "groups", "caption": {"hi": "यात्रा पर निकलने से पहले हमारे यात्री", "en": "Our yatris ready to set off"}},
  {"photo": "yatris-big-group", "cat": "groups", "caption": {"hi": "बड़े समूह के साथ हमारी चार धाम यात्रा", "en": "A large group on our Char Dham yatra"}},
  {"photo": "yatris-hotel", "cat": "groups", "caption": {"hi": "होटल के बाहर बैनर के साथ हमारे यात्री", "en": "Our yatris with the banner outside their hotel"}},
  {"photo": "yatris-van-banner", "cat": "groups", "caption": {"hi": "गाड़ी के साथ हमारे यात्रियों का समूह", "en": "A group of our yatris by their van"}},
  {"photo": "yatris-kids", "cat": "groups", "caption": {"hi": "बच्चों के साथ यात्रा पर आया परिवार", "en": "A family travelling with their children"}},
  {"photo": "yatris-family-six", "cat": "groups", "caption": {"hi": "होटल के बाहर छह लोगों का यात्री परिवार", "en": "A family of six outside their hotel"}},
  {
    "photo": "group-banner",
    "cat": "groups",
    "caption": {
      "hi": "शिवांक्षा ट्रेवल्स के बैनर के साथ हमारे यात्री",
      "en": "Our yatris with the Shivanksha Travels banner"
    }
  },
  {
    "photo": "group-aarti",
    "cat": "groups",
    "caption": {
      "hi": "हमारे यात्रियों के साथ गंगा आरती",
      "en": "Ganga aarti with our yatris"
    }
  },
  {
    "photo": "kedarnath-rain",
    "cat": "temples",
    "caption": {
      "hi": "बादलों के बीच केदारनाथ मंदिर",
      "en": "Kedarnath temple among the clouds"
    }
  },
  {
    "photo": "badrinath",
    "cat": "temples",
    "caption": {
      "hi": "बद्रीनाथ मंदिर",
      "en": "Badrinath temple"
    }
  },
  {
    "photo": "gangotri",
    "cat": "temples",
    "caption": {
      "hi": "गंगोत्री मंदिर",
      "en": "Gangotri temple"
    }
  },
  {
    "photo": "yamunotri",
    "cat": "temples",
    "caption": {
      "hi": "यमुनोत्री मंदिर और आश्रम",
      "en": "Yamunotri temple and ashram"
    }
  },
  {
    "photo": "aarti",
    "cat": "temples",
    "caption": {
      "hi": "हर की पौड़ी पर शाम की आरती",
      "en": "Evening aarti at Har Ki Pauri"
    }
  },
  {
    "photo": "himalaya-sunset",
    "cat": "mountains",
    "caption": {
      "hi": "तुंगनाथ से हिमालय पर सूर्यास्त",
      "en": "Sunset on the Himalaya from Tungnath"
    }
  },
  {
    "photo": "kedarnath-front",
    "cat": "temples",
    "caption": {
      "hi": "केदारनाथ मंदिर का प्रांगण",
      "en": "Kedarnath temple courtyard"
    }
  },
  {
    "photo": "auli",
    "cat": "mountains",
    "caption": {
      "hi": "औली से हिमालय",
      "en": "The Himalaya from Auli"
    }
  },
  {
    "photo": "devprayag",
    "cat": "mountains",
    "caption": {
      "hi": "देवप्रयाग संगम",
      "en": "Devprayag sangam"
    }
  },
  {
    "photo": "tungnath",
    "cat": "temples",
    "caption": {
      "hi": "तुंगनाथ महादेव",
      "en": "Tungnath Mahadev"
    }
  },
  {
    "photo": "chandrashila",
    "cat": "mountains",
    "caption": {
      "hi": "केदार चोटियाँ",
      "en": "The Kedar peaks"
    }
  },
  {
    "photo": "badrinath-morning",
    "cat": "temples",
    "caption": {
      "hi": "सुबह का बद्रीनाथ",
      "en": "Badrinath in the early morning"
    }
  },
  {
    "photo": "chopta",
    "cat": "mountains",
    "caption": {
      "hi": "चोपता के बुग्याल",
      "en": "Chopta meadows"
    }
  },
  {
    "photo": "valley-flowers",
    "cat": "mountains",
    "caption": {
      "hi": "फूलों की घाटी",
      "en": "Valley of Flowers"
    }
  },
  {
    "photo": "kedarnath-peaks",
    "cat": "temples",
    "caption": {
      "hi": "केदारनाथ और बर्फ़ीली चोटियाँ",
      "en": "Kedarnath and snow peaks"
    }
  },
  {
    "photo": "gangotri-2",
    "cat": "temples",
    "caption": {
      "hi": "गंगोत्री में यात्री",
      "en": "Yatris at Gangotri"
    }
  },
  {
    "photo": "yamunotri-glacier",
    "cat": "mountains",
    "caption": {
      "hi": "ग्लेशियर के नीचे यमुनोत्री",
      "en": "Yamunotri below the glacier"
    }
  },
  {
    "photo": "kuari-pass",
    "cat": "mountains",
    "caption": {
      "hi": "कुआरी पास",
      "en": "Kuari Pass"
    }
  },
  {
    "photo": "rishikesh",
    "cat": "temples",
    "caption": {
      "hi": "ऋषिकेश के मंदिर",
      "en": "Temples of Rishikesh"
    }
  },
  {
    "photo": "haridwar",
    "cat": "temples",
    "caption": {
      "hi": "हर की पौड़ी, हरिद्वार",
      "en": "Har Ki Pauri, Haridwar"
    }
  },
  {
    "photo": "rudraprayag",
    "cat": "mountains",
    "caption": {
      "hi": "रुद्रप्रयाग संगम",
      "en": "Rudraprayag sangam"
    }
  },
  {
    "photo": "hadimba",
    "cat": "temples",
    "caption": {
      "hi": "हिडिम्बा मंदिर, मनाली",
      "en": "Hadimba temple, Manali"
    }
  },
  {
    "photo": "solang",
    "cat": "mountains",
    "caption": {
      "hi": "बर्फ़ में सोलांग घाटी",
      "en": "Solang valley in snow"
    }
  }
];

export const GALLERY_CATEGORIES: Category[] = [
  {
    "id": "all",
    "label": {
      "hi": "सभी",
      "en": "All"
    }
  },
  {
    "id": "temples",
    "label": {
      "hi": "मंदिर",
      "en": "Temples"
    }
  },
  {
    "id": "groups",
    "label": {
      "hi": "हमारे यात्री",
      "en": "Our groups"
    }
  },
  {
    "id": "mountains",
    "label": {
      "hi": "पहाड़",
      "en": "Mountains"
    }
  }
];

export const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  "rishikesh": {
    "file": "Rishikesh view across bridge.jpg",
    "licence": "CC BY 2.0",
    "author": "meg and rahul"
  },
  "kedarnath-front": {
    "file": "Kedarnath Temple.jpg",
    "licence": "Public domain",
    "author": "Shaq774 at en.wikipedia"
  },
  "yamunotri": {
    "file": "Yamunotri temple and ashram.jpg",
    "licence": "CC BY-SA 3.0",
    "author": "Atarax42"
  },
  "gangotri": {
    "file": "Gangotri temple.jpg",
    "licence": "CC BY-SA 3.0",
    "author": "Atarax42"
  },
  "tungnath": {
    "file": "Tungnath temple 2.jpg",
    "licence": "CC BY 2.0",
    "author": "Varun Shiv Kapur"
  },
  "badrinath": {
    "file": "Badrinath Temple-Saugata Das2.JPG",
    "licence": "CC BY-SA 3.0",
    "author": "Saugatadas1"
  },
  "badrinath-morning": {
    "file": "Badrinath temple in early morning.JPG",
    "licence": "CC BY-SA 3.0",
    "author": "Bahuln89"
  },
  "auli": {
    "file": "View of Himalayas from Auli.JPG",
    "licence": "CC BY-SA 3.0",
    "author": "Induhari"
  },
  "hadimba": {
    "file": "Hadimba Temple, Manali.JPG",
    "licence": "CC BY-SA 3.0",
    "author": "Shriniwas Deshmukh"
  },
  "aarti": {
    "file": "Evening aarti at Har-ki-pauri, Haridwar.JPG",
    "licence": "CC BY-SA 3.0",
    "author": "Ekabhishek"
  },
  "chandrashila": {
    "file": "Kedar & Kedar Dome.jpg",
    "licence": "CC BY-SA 3.0",
    "author": "Mountain monk"
  },
  "gangotri-2": {
    "file": "Gangotri temple in Uttarakhand..jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Arupamdas"
  },
  "kuari-pass": {
    "file": "Kuanri Pass, Uttarakhand, 4300m.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Ashwani Kumar"
  },
  "solang": {
    "file": "Solang valley under snow, 2015.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Bleezebub"
  },
  "rudraprayag": {
    "file": "Rudraprayag 01.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Karunamay Mukhopadhyay"
  },
  "valley-flowers": {
    "file": "Valley of Flowers,Uttarakhand 16.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Anshusk"
  },
  "yamunotri-glacier": {
    "file": "Yamunotri temple under the glacier.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Anurag.vq"
  },
  "haridwar": {
    "file": "Har Ki Pauri at Haridwar, India.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Kanu 887"
  },
  "chopta": {
    "file": "Mejastic Meadows.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Shubhsrt7"
  },
  "himalaya-sunset": {
    "file": "Mighty Himalayas from tungnath.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Shubhsrt7"
  },
  "kedarnath-rain": {
    "file": "Kedarnath Temple in Rainy season.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Shivam Kumar 766"
  },
  "kedarnath-peaks": {
    "file": "Kedarnath temple in uttarakhand.jpg",
    "licence": "CC BY-SA 4.0",
    "author": "Nehasnaps0306"
  },
  "devprayag": {
    "file": "A confluence of Alaknanda and Bhagirathi rivers, Devprayag, Uttarakhand.jpg",
    "licence": "CC0",
    "author": "Ms Sarah Welch"
  }
};

export const WHY_US: WhyItem[] = [
  {
    "icon": "M3 12l9-8 9 8M5 10v10h14V10M9 20v-6h6v6",
    "title": {
      "hi": "आपका होटल पहले से बुक",
      "en": "Your hotel is booked"
    },
    "text": {
      "hi": "पूरे रास्ते साफ़ और जाँचे हुए होटल, आपके घर से निकलने से पहले बुक।",
      "en": "Clean, checked hotels on the whole route, booked before you leave home."
    }
  },
  {
    "icon": "M5 17h14M6 17l1.5-6h9L18 17M8 11V8a4 4 0 0 1 8 0v3M7 20a1.5 1.5 0 1 0 0-3M17 20a1.5 1.5 0 1 0 0-3",
    "title": {
      "hi": "आपकी अपनी गाड़ी",
      "en": "Your own vehicle"
    },
    "text": {
      "hi": "पूरी यात्रा के लिए साफ़ गाड़ी और पहाड़ों का अनुभवी ड्राइवर।",
      "en": "A clean vehicle with an experienced hill driver for the full yatra."
    }
  },
  {
    "icon": "M4 11h16M6 11a6 6 0 0 0 12 0M12 5v3M9 6l1 2M15 6l-1 2",
    "title": {
      "hi": "रास्ते में भोजन",
      "en": "Meals on the way"
    },
    "text": {
      "hi": "आपके पैकेज के अनुसार सादा, स्वच्छ भोजन, ताकि किसी को खाना ढूँढना न पड़े।",
      "en": "Simple, hygienic meals as per your package, so nobody hunts for food."
    }
  },
  {
    "icon": "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z",
    "title": {
      "hi": "बस एक कॉल दूर",
      "en": "One call away"
    },
    "text": {
      "hi": "हमारी देहरादून टीम शुरू से अंत तक फ़ोन पर आपके साथ रहती है।",
      "en": "Our Dehradun team stays on the phone with you from start to finish."
    }
  }
];

export type { Bi };
