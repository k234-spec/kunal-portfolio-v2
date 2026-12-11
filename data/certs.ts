export interface Certification {
  id: string;
  name: string;
  platform: string;
  date: string;
  kind: "Certification" | "Honor & Award";
  verifyUrl?: string;
  image?: string;
}

export const certifications: Certification[] = [
  {
    id: "oracle-agentic-ai",
    name: "Oracle Agentic AI Certified Foundations Associate",
    platform: "Oracle",
    date: "2025",
    kind: "Certification",
  },
  {
    id: "joule-studio",
    name: "Introducing Joule Studio",
    platform: "SAP",
    date: "2025",
    kind: "Certification",
  },
  {
    id: "google-ux",
    name: "Foundation of User Experience (UX) Design",
    platform: "Google / Coursera",
    date: "2023",
    kind: "Certification",
    verifyUrl: "/ui-ux-certificate.jpg",
    image: "/ui-ux-certificate.jpg",
  },
  {
    id: "accenture-nordics",
    name: "Accenture Nordics - Developer Job Simulation",
    platform: "Accenture / Forage",
    date: "2024",
    kind: "Certification",
  },
  {
    id: "google-data",
    name: "Foundations: Data, Data, Everywhere",
    platform: "Google / Coursera",
    date: "2023",
    kind: "Certification",
  },
  {
    id: "stock-market-ai",
    name: "Stock Market Using AI",
    platform: "Spring Pad Institute",
    date: "2023",
    kind: "Certification",
    verifyUrl: "/stock-market-certificate.jpg",
    image: "/stock-market-certificate.jpg",
  },
  {
    id: "innovation-fair-award",
    name: "Best Committee Award — Innovation Fair 2023",
    platform: "Lingaya's Vidyapeeth",
    date: "2023",
    kind: "Honor & Award",
  },
];
