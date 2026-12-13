export interface Certification {
  id: string;
  name: string;
  platform: string;
  date: string;
  kind: "Certification" | "Honor & Award";
  verifyUrl?: string;
  image?: string;
  isBadge?: boolean;
}

export const certifications: Certification[] = [
  {
    id: "oracle-agentic-ai",
    name: "Oracle Agentic AI Certified Foundations Associate",
    platform: "Oracle",
    date: "2025",
    kind: "Certification",
    verifyUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=756515A326D086A08AC1915B97818675A6989AE442F915E6DF65CF0AAA422151",
    image: "/certs/oracle-agentic-ai.png",
    isBadge: true,
  },
  {
    id: "sap-joule-studio",
    name: "Introducing Joule Studio",
    platform: "SAP Learning",
    date: "2025",
    kind: "Certification",
    verifyUrl: "https://badger.learning.sap.com/verify/xekun-vanas-sitol-decor-vakin",
    image: "/certs/sap-joule-studio.png",
    isBadge: true,
  },
  {
    id: "sap-cloud-erp",
    name: "Exploring SAP Cloud ERP",
    platform: "SAP Learning",
    date: "2025",
    kind: "Certification",
    verifyUrl: "https://badger.learning.sap.com/verify/xatuk-ginuc-heryb-sefif-vutov",
    image: "/certs/sap-cloud-erp.png",
    isBadge: true,
  },
  {
    id: "ey-ai-skills-passport",
    name: "AI Skills Passport — Certificate of Completion",
    platform: "EY",
    date: "2025",
    kind: "Certification",
    verifyUrl: "https://gsp.ey.com/shared-certificate/733c03094c2b4800b1c1d6c20a7955e1",
    image: "/certs/ey-ai-skills.png",
  },
  {
    id: "accenture-developer",
    name: "Accenture Nordics — Developer Program",
    platform: "Accenture · Forage",
    date: "Feb 2022",
    kind: "Certification",
    verifyUrl: "/certs/accenture-developer.png",
    image: "/certs/accenture-developer.png",
  },
  {
    id: "aws-ml-art-of-possible",
    name: "Introduction to Machine Learning: Art of the Possible",
    platform: "AWS Training & Certification",
    date: "Apr 2021",
    kind: "Certification",
    verifyUrl: "/certs/aws-ml-art-of-possible.jpg",
    image: "/certs/aws-ml-art-of-possible.jpg",
    isBadge: true,
  },
  {
    id: "careerflow-cert",
    name: "Careerflow.ai Verified Certificate",
    platform: "Careerflow.ai",
    date: "Verified",
    kind: "Certification",
    verifyUrl: "https://app.careerflow.ai/certificate/413159558546",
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
