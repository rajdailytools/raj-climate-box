export interface NetworkSite {
  id: number;
  name: string;
  url: string | null;
  category: string;
  description: string;
  icon: string;
  isCurrent?: boolean;
  note?: string;
}

export const PARENT_NETWORK = {
  name: 'RajToolBox Network',
  url: 'https://www.rajtoolbox.com/',
  founder: 'Raj Singh Sengar',
  qualification: 'B.Sc. Physics',
  email: 'rajdailytools@gmail.com',
} as const;

export const CONTACT_EMAIL = PARENT_NETWORK.email;

/**
 * Official 26-website RajToolBox Network directory.
 * All supplied URLs are preserved accurately.
 * RajYouTubeBox URL is intentionally left null until verified — never invent or duplicate another site's URL.
 */
export const RAJTOOLBOX_NETWORK: NetworkSite[] = [
  {
    id: 1,
    name: 'RajDevBox',
    url: 'https://www.rajdevbox.online/',
    category: 'Developer',
    description: 'Code formatters, converters, JSON helpers, and everyday web developer utilities.',
    icon: 'Code2',
  },
  {
    id: 2,
    name: 'RajResumeBox',
    url: 'https://www.rajresumebox.online/',
    category: 'Career',
    description: 'Resume builders, CV formatting helpers, and job application writing tools.',
    icon: 'FileText',
  },
  {
    id: 3,
    name: 'RajHRBox',
    url: 'https://www.rajhrbox.online/',
    category: 'HR & Workplace',
    description: 'Human resources calculators, payroll estimators, and workplace utility tools.',
    icon: 'Users',
  },
  {
    id: 4,
    name: 'RajStudyBox',
    url: 'https://www.rajstudybox.online/',
    category: 'Education',
    description: 'Student study aids, academic calculators, and learning productivity utilities.',
    icon: 'GraduationCap',
  },
  {
    id: 5,
    name: 'RajJobBox',
    url: 'https://www.rajjobbox.online/',
    category: 'Career',
    description: 'Job search utilities, salary calculators, and career planning tools.',
    icon: 'Briefcase',
  },
  {
    id: 6,
    name: 'RajBusinessBox',
    url: 'https://www.rajbusinessbox.online/',
    category: 'Business',
    description: 'Business calculators, margin tools, invoicing helpers, and planning utilities.',
    icon: 'Building2',
  },
  {
    id: 7,
    name: 'RajFitBox',
    url: 'https://www.rajfitbox.online/',
    category: 'Health & Fitness',
    description: 'Fitness trackers, BMI, calorie, workout, and wellness calculation tools.',
    icon: 'Activity',
  },
  {
    id: 8,
    name: 'RajSpeedBox',
    url: 'https://www.rajspeedbox.online/',
    category: 'Speed & Network',
    description: 'Internet speed testing, bandwidth conversion, and performance tools.',
    icon: 'Gauge',
  },
  {
    id: 9,
    name: 'RajShippingBox',
    url: 'https://www.rajshippingbox.online/',
    category: 'Logistics',
    description: 'Shipping dimension, volumetric weight, freight, and parcel calculation tools.',
    icon: 'Package',
  },
  {
    id: 10,
    name: 'RajSocialBox',
    url: 'https://www.rajsocialbox.online/',
    category: 'Social Media',
    description: 'Social media caption, formatting, sizing, and creator planning utilities.',
    icon: 'Share2',
  },
  {
    id: 11,
    name: 'RajVideoBox',
    url: 'https://www.rajvideobox.online/',
    category: 'Video',
    description: 'Video sizing, bitrate, aspect ratio, duration, and production utilities.',
    icon: 'Video',
  },
  {
    id: 12,
    name: 'RajMusicBox',
    url: 'https://www.rajmusicbox.online/',
    category: 'Music & Audio',
    description: 'Audio tempo, BPM, pitch, and music-related utility calculators.',
    icon: 'Music',
  },
  {
    id: 13,
    name: 'RajYouTubeBox',
    url: null,
    category: 'Creator Tools',
    description: 'Creator workflow utilities within the RajToolBox Network.',
    icon: 'PlaySquare',
    note: 'URL pending verification',
  },
  {
    id: 14,
    name: 'RajSolarBox',
    url: 'https://www.rajsolarbox.online/',
    category: 'Solar Energy',
    description: 'Solar panel sizing, output estimation, battery, and clean energy calculators.',
    icon: 'Sun',
  },
  {
    id: 15,
    name: 'RajTravelBox',
    url: 'https://www.rajtravelbox.online/',
    category: 'Travel',
    description: 'Trip planning calculators, time zone tools, distance, and travel utilities.',
    icon: 'Plane',
  },
  {
    id: 16,
    name: 'RajClimateBox',
    url: 'https://www.rajclimatebox.online/',
    category: 'Climate & Weather',
    description: 'Live weather, 7–15 day forecasts, AQI, climate data, and environmental calculators.',
    icon: 'CloudSun',
    isCurrent: true,
  },
  {
    id: 17,
    name: 'RajAgriBox',
    url: 'http://rajagribox.online/',
    category: 'Agriculture',
    description: 'Farming calculators, crop planning helpers, and agricultural measurement tools.',
    icon: 'Sprout',
  },
  {
    id: 18,
    name: 'RajInvestBox',
    url: 'http://rajinvestbox.online/',
    category: 'Finance',
    description: 'Investment return, compound interest, SIP, and financial planning calculators.',
    icon: 'TrendingUp',
  },
  {
    id: 19,
    name: 'RajTechBox',
    url: 'https://www.rajtechbox.online/',
    category: 'Technology',
    description: 'Everyday tech calculators, hardware comparisons, and digital utilities.',
    icon: 'Cpu',
  },
  {
    id: 20,
    name: 'RajFashionBox',
    url: 'https://rajfashionbox.online/',
    category: 'Fashion',
    description: 'Apparel sizing converters, styling helpers, and wardrobe calculation tools.',
    icon: 'Shirt',
  },
  {
    id: 21,
    name: 'RajPropertyBox',
    url: 'https://www.rajpropertybox.online/',
    category: 'Property',
    description: 'Area converters, property cost estimators, and real estate calculators.',
    icon: 'Home',
  },
  {
    id: 22,
    name: 'RajPetBox',
    url: 'https://rajpetbox.online/',
    category: 'Pet Care',
    description: 'Pet age converters, nutrition helpers, and everyday pet care calculators.',
    icon: 'Heart',
  },
  {
    id: 23,
    name: 'RajPrintBox',
    url: 'http://rajprintbox.online/',
    category: 'Print & Design',
    description: 'Print DPI, paper sizing, layout measurements, and publishing utilities.',
    icon: 'Printer',
  },
  {
    id: 24,
    name: 'RajLanguageBox',
    url: 'https://www.rajlanguagebox.online/',
    category: 'Language',
    description: 'Text utilities, readability tools, and multilingual writing helpers.',
    icon: 'Languages',
  },
  {
    id: 25,
    name: 'RajMathBox',
    url: 'https://www.rajmathbox.online/',
    category: 'Mathematics',
    description: 'Algebra, geometry, statistics, percentage, and scientific math calculators.',
    icon: 'Calculator',
  },
  {
    id: 26,
    name: 'RajParentBox',
    url: 'https://rajparentbox.online/',
    category: 'Parenting',
    description: 'Family planning helpers, child growth reference tools, and parenting calculators.',
    icon: 'Baby',
  },
];
