import { EventPreset } from "../types";

export const CERTIFICATION_TRACKS = [
  'ISSCA Certification in Regenerative Medicine & Cellular Therapies',
  'ISSCA Certification in Advanced Peptide Therapy',
  'ISSCA Advanced Regenerative Aesthetics Certification',
  'ISSCA Certification in Regenerative MSK & Sports',
  'ISSCA Gyneco-Regenerativa 2.0 Certification'
];

export const REGENERATION_REASONS = [
  'Logo used is old/incorrect',
  'People/faces are distorted',
  'Event dates are incorrect',
  'Event name/Headline is incorrect',
  'Text is illegible/blurry',
  'Wrong language used',
  'Colors do not match brand guidelines',
  'Layout is cluttered/messy',
  'Venue name is missing/wrong',
  'Flag is missing or incorrect'
];

export const EVENTS: EventPreset[] = [
  { 
    id: 'issca-116', 
    name: 'ISSCA 116: Cancún',
    eventNumber: '116',
    subHeadline: 'Exosome Conference',
    country: 'Mexico', 
    city: 'Cancún', 
    date: 'March 13–14', 
    venue: 'InterContinental Presidente Cancun Resort', 
    flag: '🇲🇽',
    certifications: [
      'ISSCA Certification in Regenerative Medicine & Cellular Therapies',
      'ISSCA Advanced Regenerative Aesthetics Certification'
    ]
  },
  { 
    id: 'issca-117', 
    name: 'ISSCA 117: Asunción',
    eventNumber: '117',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Paraguay', 
    city: 'Asunción', 
    date: 'March 19–20', 
    venue: 'Sheraton Asuncion Hotel', 
    flag: '🇵🇾',
    certifications: [
      'ISSCA Certification in Regenerative Medicine & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-118', 
    name: 'ISSCA 118: Lahore',
    eventNumber: '118',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Pakistan', 
    city: 'Lahore',
    date: 'April 3–4', 
    venue: '', 
    flag: '🇵🇰',
    certifications: [
      'ISSCA Certification in Regenerative Medicine & Cellular Therapies'
    ]
  },
  { 
    id: 'issca-119', 
    name: 'ISSCA 119: Lisbon',
    eventNumber: '119',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Portugal', 
    city: 'Cascais', 
    date: 'April 10–11', 
    venue: 'Hotel Cascais Miragem', 
    flag: '🇵🇹',
    certifications: [
      'ISSCA Certification in Regenerative Medicine & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-120', 
    name: 'ISSCA 120: São Paulo',
    eventNumber: '120',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Brazil', 
    city: 'São Paulo', 
    date: 'April 17–18', 
    venue: 'Pullman São Paulo Vila Olímpia', 
    flag: '🇧🇷',
    certifications: [
      'ISSCA Certification in Regeneration & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-121', 
    name: 'ISSCA 121: Dushanbe',
    eventNumber: '121',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Tajikistan', 
    city: 'Dushanbe', 
    date: 'April 24–25', 
    venue: '', 
    flag: '🇹🇯',
    certifications: [
      'ISSCA Certification in Regeneration & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-122', 
    name: 'ISSCA 122: Punta Cana',
    eventNumber: '122',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Dominican Republic', 
    city: 'Punta Cana', 
    date: 'May 8–9', 
    venue: 'Grand Bávaro Princess All Suites Resort – Punta Cana', 
    flag: '🇩🇴',
    certifications: [
      'ISSCA Certification in Regeneration & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-123', 
    name: 'ISSCA 123: Lima',
    eventNumber: '123',
    subHeadline: 'Peptide World Congress',
    country: 'Peru', 
    city: 'Lima', 
    date: 'May 22–23', 
    venue: '', 
    flag: '🇵🇪',
    certifications: [
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-124', 
    name: 'ISSCA 124: Dubai',
    eventNumber: '124',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'UAE', 
    city: 'Dubai', 
    date: 'June 5–6', 
    venue: '', 
    flag: '🇦🇪',
    certifications: [
      'ISSCA Certification in Regeneration & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-125', 
    name: 'ISSCA 125: Buenos Aires',
    eventNumber: '125',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Argentina', 
    city: 'Buenos Aires', 
    date: 'July 10–11', 
    venue: 'Hotel Hilton Buenos Aires', 
    flag: '🇦🇷',
    certifications: [
      'ISSCA Certification in Regeneration & Cellular Therapies',
      'ISSCA Gyneco-Regenerativa 2.0 Certification',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-126', 
    name: 'ISSCA 126: Cancún',
    eventNumber: '126',
    subHeadline: 'Global Summit',
    country: 'Mexico', 
    city: 'Cancún', 
    date: 'September 11–12', 
    venue: '', 
    flag: '🇲🇽',
    certifications: [
      'ISSCA Certification in Regeneration & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy',
      'ISSCA Advanced Regenerative Aesthetics Certification',
      'ISSCA CERTIFICATION IN REGENERATIVE MSK & SPORTS'
    ]
  },
  { 
    id: 'issca-127', 
    name: 'ISSCA 127: Santa Cruz',
    eventNumber: '127',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Bolivia', 
    city: 'Santa Cruz', 
    date: 'October 2–3', 
    venue: '', 
    flag: '🇧🇴',
    certifications: [
      'ISSCA Certification in Regeneration & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-128', 
    name: 'ISSCA 128: Milán',
    eventNumber: '128',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Italy', 
    city: 'Milán', 
    date: 'October 16–17', 
    venue: 'Castello Sforzesco', 
    flag: '🇮🇹',
    certifications: [
      'ISSCA Certification in Regeneration & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  },
  { 
    id: 'issca-129', 
    name: 'ISSCA 129: Madrid',
    eventNumber: '129',
    subHeadline: 'Regenerative Medicine Conference',
    country: 'Spain', 
    city: 'Madrid', 
    date: 'November 6–7', 
    venue: '', 
    flag: '🇪🇸',
    certifications: [
      'ISSCA Certification in Regeneration & Cellular Therapies',
      'ISSCA Certification in Advanced Peptide Therapy'
    ]
  }
];

export const FLAGS = {
  'Mexico': '🇲🇽',
  'Paraguay': '🇵🇾',
  'Pakistan': '🇵🇰',
  'Portugal': '🇵🇹',
  'Brazil': '🇧🇷',
  'Tajikistan': '🇹🇯',
  'Dominican Republic': '🇩🇴',
  'Peru': '🇵🇪',
  'UAE': '🇦🇪',
  'Argentina': '🇦🇷',
  'Bolivia': '🇧🇴',
  'Italy': '🇮🇹',
  'Spain': '🇪🇸'
};
