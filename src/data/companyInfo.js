export const companyInfo = {
  name: "USK Pharma",
  fullName: "USK PHARMA",
  tagline: "We help you feel better as we pray for the best.",
  foundedYear: 2016,
  owner: { name: "Hirdesh Sharma", role: "Owner" },
  description:
    "USK Pharma is a trusted pharmaceutical supplier based in Indore, Madhya Pradesh, serving customers with a growing range of quality tablets, capsules, syrups and suspensions since 2016.",
  phone: "+91-9410085005",
  email: "uskpharma3@gmail.com",
  address: {
    line1: "Plot No. 811, Govind Colony, Tikria Badshah Road",
    line2: "Indore, Madhya Pradesh 452006",
  },
  // Matches the company's Google Business listing, which pins the exact spot.
  // (The street address alone geocodes to the wrong neighbourhood.)
  mapQuery: "USK Pharma, Indore",
  hours: [
    { day: "Monday – Thursday", time: "8:00 AM – 10:00 PM" },
    { day: "Friday", time: "9:00 AM – 7:00 PM" },
    { day: "Saturday – Sunday", time: "10:00 AM – 5:00 PM" },
  ],
  social: {
    facebook: "https://www.facebook.com/p/USK-Pharma-100063753827562/",
    instagram: "https://www.instagram.com/uskpharma/",
  },
};

export const coreValues = [
  {
    title: "Patients First",
    description:
      "Patients come first in everything we do. We aim to improve patients' health and happiness while expanding access to quality medicines.",
    icon: "heart-pulse",
  },
  {
    title: "Teamwork",
    description:
      "A commitment to common goals built on open, honest communication and mutual support across our entire team.",
    icon: "users",
  },
  {
    title: "Technologically Forward",
    description:
      "Guided by a commitment to better health, we identify and meet patient needs through continuous innovation.",
    icon: "flask",
  },
  {
    title: "Culturally Respectful",
    description:
      "Mutual respect, inclusion, accountability and warmth — an environment where everyone belongs.",
    icon: "shield-check",
  },
];

export const highlights = [
  { label: "Founded", value: "2016" },
  { label: "Products", value: "30+" },
  { label: "Support", value: "24x7" },
  { label: "Based In", value: "Indore, MP" },
];
