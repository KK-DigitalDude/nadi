export const PHONE_WA = '919443828187';
export const PHONE_DISPLAY = '+91 94438 28187';
export const PHONE_ALT = '+91 74023 27303';
export const EMAIL = 'sriagathiyastrology@gmail.com';

const site = () => (typeof window !== 'undefined' ? window.location.host : 'our website');

export const waLink = (text) => `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`;
export const defaultWaText = () =>
  `Namaste 🙏 I came across your website (${site()}) and would like to know more about Nadi astrology.`;

export const i18n = {
  en: {
    nav: [
      ['nadi', 'About Nadi'],
      ['services', 'Services'],
      ['online', 'Online Prediction'],
      ['kandams', 'Kandams'],
      ['history', 'History'],
      ['contact', 'Contact'],
    ],
    eyebrow: 'Sri Agathiya Siva Nadi · Vaitheeswaran Koil & Chennai',
    h1a: 'Your destiny is not fixed.',
    h1b: 'Nadi astrology can change it.',
    lead: 'Welcome to Sivasamy Siva Nadi Astrology Center. For five generations our family has read the ancient palm leaves of the sages — in person and online, for seekers across the world.',
    cta1: 'Book a Reading',
    cta2: 'Chat on WhatsApp',
    call: 'Call',
    lang: 'தமிழ்',
  },
  ta: {
    nav: [
      ['nadi', 'நாடி பற்றி'],
      ['services', 'சேவைகள்'],
      ['online', 'ஆன்லைன்'],
      ['kandams', 'காண்டங்கள்'],
      ['history', 'வரலாறு'],
      ['contact', 'தொடர்பு'],
    ],
    eyebrow: 'ஸ்ரீ அகத்திய சிவ நாடி · வைத்தீஸ்வரன் கோயில் & சென்னை',
    h1a: 'உங்கள் விதி நிலையானதல்ல.',
    h1b: 'நாடி ஜோதிடம் அதை மாற்றும்.',
    lead: 'ஐந்து தலைமுறைகளாக சிவசாமி குடும்பம் முனிவர்களின் பழங்கால ஓலைச்சுவடிகளை வாசித்து, உலகெங்கும் உள்ளோருக்கு வழிகாட்டி வருகிறது.',
    cta1: 'பதிவு செய்யுங்கள்',
    cta2: 'வாட்ஸ்அப்',
    call: 'அழைக்க',
    lang: 'English',
  },
};

export const steps = [
  { n: '01', t: 'Share your thumb impression', d: 'Your thumb print is the key. It is matched to one of the thousands of leaf bundles in the library. Online, you send your details and we guide you.' },
  { n: '02', t: 'The leaf is searched', d: 'The reader looks for the single leaf that carries your name, parents and life story. If no leaf is found, the fee is returned.' },
  { n: '03', t: 'The leaf is read for you', d: 'Verses in ancient Tamil are translated to your language, with a copy of the writing and an audio recording of the session.' },
  { n: '04', t: 'Remedies & guidance', d: 'Where the leaf indicates, poojas, homams and simple remedies are suggested and can be arranged on your behalf.' },
];

export const kandams = [
  ['I', 'General Life', 'Your character, appearance, nature and the broad shape of your life as written in the first chapter.'],
  ['II', 'Family & Wealth', 'Early education, speech, family wealth and the circle of people you grow up with.'],
  ['III', 'Siblings & Courage', 'Brothers and sisters, courage, short journeys and self-effort.'],
  ['IV', 'Home & Mother', 'Mother, property, vehicles, comfort and inner contentment.'],
  ['V', 'Children', 'Children, creativity, intelligence and the merit carried from past lives.'],
  ['VI', 'Health & Obstacles', 'Illness, debts, rivals and the ways to overcome them.'],
  ['VII', 'Marriage', 'Spouse, partnerships, the timing of marriage and married life.'],
  ['VIII', 'Longevity', 'Sudden changes, transformation, life span and hidden matters.'],
  ['IX', 'Fortune & Father', 'Father, good fortune, dharma, pilgrimage and teachers.'],
  ['X', 'Career', 'Profession, status, business and the work you are born to do.'],
  ['XI', 'Gains', 'Income, fulfilment of desires, friends and elder siblings.'],
  ['XII', 'Release', 'Expenses, foreign travel, sleep, liberation and spiritual path.'],
];

export const services = [
  { g: 'ॐ', t: 'Nadi Astrology', d: 'Palm-leaf readings in person, by Skype or online, with a translated copy of your leaf.', q: 'Nadi Astrology reading' },
  { g: '◈', t: 'Gem Astrology', d: 'Guidance on gemstones matched to your chart — worn with understanding, not fear.', q: 'Gem Astrology' },
  { g: '☉', t: 'Vedic Astrology', d: 'Horoscope study, dasha periods, compatibility and auspicious timing.', q: 'Vedic Astrology' },
  { g: '№', t: 'Numerology', d: 'The meaning of your name and birth numbers, and how to align them.', q: 'Numerology' },
  { g: '☸', t: 'Poojas & Homams', d: 'Special poojas and homams performed on your behalf if you cannot attend.', q: 'Poojas & Homams' },
  { g: '✺', t: 'Yantras', d: 'Energised yantras advised in Vedic tradition for health, wealth and welfare.', q: 'Yantras' },
  { g: '♖', t: 'Statues & Idols', d: 'Sacred idols and statues arranged for worship or donation as a remedy.', q: 'Statues & Idols' },
];

export const generations = [
  { m: 'SS', n: 'Sri Samy Sachithanantham', r: 'Great-grandfather', y: 'The beginning' },
  { m: 'AA', n: 'Sri Arul Siva Arumugam', r: 'Grandfather', y: 'Second generation' },
  { m: 'AS', n: 'Guruji A. Sivasamy, M.A., Ph.D', r: 'Father', y: 'Third generation' },
  { m: 'IS', n: 'Sri. Iswariya Sivasamy, M.Sc', r: 'Chief Advisor', y: 'Fifth generation today' },
];

export const countries = ['Canada', 'Russia', 'United Kingdom', 'USA', 'UAE', 'Malaysia', 'China', 'Hong Kong', 'Australia', 'Singapore', 'Italy', 'Brazil', 'Germany', 'France', 'Japan', 'New Zealand'];

export const fallbackVoices = [
  { _id: 'a', name: 'Dhaval', place: 'Returning visitor', text: 'I had my reading in 2003 and what the leaf said has been coming true ever since. I came back to know more.' },
  { _id: 'b', name: 'Dr. Aravind Babu', place: 'Gachibowli', text: 'I have been visiting since 1987 — about forty times. It has helped me many times, and sometimes it is surprisingly accurate.' },
  { _id: 'c', name: 'Naveen Krishnan', place: 'Visitor', text: 'The reading gave me clear direction about what to do and what to avoid. I recommend everyone to visit once.' },
  { _id: 'd', name: 'M. Meenakshi Sundaram', place: 'Visitor', text: 'The leaf spoke about details of my family members. I now feel hopeful about my future.' },
];

export const offices = [
  {
    t: 'Head Office · Vaitheeswaran Koil',
    n: 'Guruji A. Sivasamy',
    a: 'Sri Agasthya Mahasiva Sukshuma Nadi Jyothida Nilayam, 18, Milladi Street, Vaitheeswaran Koil, Sirkali Taluk, Nagapattinam Dist.',
    p: '04364 279 463',
    tel: '+914364279463',
    map: 'https://goo.gl/maps/iYdwHjWuhNcux5j79',
  },
  {
    t: 'Branch Office · Chennai',
    n: 'Mrs. S. Iswariya Sivasamy, M.Sc',
    a: 'D.No. 10/123, Vimala Nagar, 1st Cross Street, near Domino’s, Medavakkam, Chennai – 600 100, Tamil Nadu.',
    p: '94438 28187',
    tel: '+919443828187',
    map: 'https://g.page/nadi-astrology-chennai?share',
  },
];

export const stays = [
  ['Sri Abhirami Lodge (Deluxe) A/C', 'Mayiladuthurai Road', '04364 279311'],
  ['Shree Bakkiam Lodge A/C', 'South Car Street', '04364 279460'],
];

export const greatThings = [
  { g: '❦', t: 'Read from ancient palm leaves', d: 'Predictions are read by an experienced reader from palm leaves written by the sages.' },
  { g: '✎', t: 'A copy of your writing', d: 'You are given a copy of what the leaf says, to keep and revisit.' },
  { g: '⇄', t: 'Translated for you', d: 'The leaves are in ancient Tamil. Translation into your language is arranged at the office.' },
  { g: '◉', t: 'Online, Skype or in person', d: 'Choose the way that suits you — from anywhere in the world.' },
  { g: '♫', t: 'Audio recording', d: 'Your session can be audio-recorded so you can listen again and again.' },
  { g: '☝', t: 'Your thumb impression', d: 'The thumb impression helps locate your own leaf in the palm-leaf library.' },
];

export const trust = [
  { g: 'SS', t: 'Sri Samy Sachithanantham', d: 'Great-grandfather' },
  { g: 'AA', t: 'Sri Arul Siva Arumugam', d: 'Grandfather' },
  { g: 'AS', t: 'Guruji A. Sivasamy, M.A., Ph.D', d: 'Father · Srimahasiva Nadi Astrology' },
  { g: 'IS', t: 'Sri. Iswariya Sivasamy, M.Sc', d: 'Chief Advisor · 5th generation' },
  { g: '250+', t: 'Years of practice', d: 'Nadi reading in one family' },
  { g: '300', t: 'Years in Vaitheeswaran Koil', d: 'Since the bundles arrived here' },
];

export const visitors = ['Amit Shah', 'Pranab Mukherjee', 'Vijayakanth', 'Premalatha Vijayakanth', 'Chiranjeevi', 'D K Shivakumar', 'DK Suresh', 'H D Deve Gowda', 'Igbal Singh', 'Konijeti Rosaiah', 'N T Rama Rao', 'Pa Vijay', 'Anil Sharma', 'Sanjay Dutt', 'Sarekoppa Bangarappa', 'Y S Rajasekhara Reddy'];

export const history = [
  'It is difficult to say exactly when nadi astrology began. The writings are said to be thousands of years old, composed by the saints and sages on palm leaves.',
  'The bundles of leaves reached Vaitheeswaran Koil about 300 years ago, and have been read and preserved by the family ever since.',
];
