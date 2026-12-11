export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  current: boolean;
  contributions: string[];
  logo?: string;
}

export const experience: Experience[] = [
  {
    id: "kiran-consultants",
    company: "Kiran Consultants Pvt Ltd",
    role: "ERP Functional Consultant",
    duration: "Feb 2025 - Present",
    current: true,
    contributions: [
      "Translated complex manufacturing workflows into technical requirements for engineering teams, defining system architecture and integration points.",
      "Led the evaluation and strategic integration of AI automation tools to optimize enterprise operations.",
      "Acted as a technical liaison between business stakeholders and developers, ensuring accurate deployment of SaaS workflow solutions.",
    ],
    logo: "/kiran-consultants.jpg",
  },
  {
    id: "k2-product-lead",
    company: "K²",
    role: "Technical Product Lead",
    duration: "Aug 2025 - Present",
    current: true,
    contributions: [
      "Managed the end-to-end product lifecycle for digital solutions, ensuring alignment with client needs.",
      "Architected and developed custom web applications, focusing on data models and UI/UX structures.",
      "Collaborated with cross-functional teams to create PRDs and facilitate smooth deployment and handoff.",
    ],
  },
  {
    id: "brawn-laboratories",
    company: "Brawn Laboratories Limited",
    role: "Enterprise Resources Planning Executive",
    duration: "Feb 2024 - Feb 2025",
    current: false,
    contributions: [
      "Spearheaded the digital transformation of ERP operations at Brawn Laboratories Limited, a leading pharmaceutical manufacturer.",
      "Enhanced system performance by 30%, enabling more efficient data-driven process control.",
      "Collaborated with cross-functional teams to implement innovative solutions that streamlined operations.",
    ],
    logo: "/brawn.jpg",
  },
  {
    id: "innovate-labs",
    company: "Innovate Labs Private Limited",
    role: "Web Development Intern",
    duration: "Jul 2023 - Sep 2023",
    current: false,
    contributions: [
      "Developed a real-time data visualization dashboard for monitoring AR/VR application performance using React.js.",
      "Designed and hosted a product showcase website, enhancing user experience for technology demonstrations.",
      "Collaborated closely with the engineering team on frontend architecture and UI component development.",
    ],
    logo: "/innovate-labs.jpg",
  },
  {
    id: "sparks-foundation",
    company: "The Sparks Foundation",
    role: "Web Developer",
    duration: "Feb 2022 - Mar 2022",
    current: false,
    contributions: [
      "Developed and deployed a banking management web application during an open-source internship.",
      "Implemented core CRUD functionality utilizing HTML, CSS, and JavaScript to enhance user experience.",
      "Collaborated with a diverse team to contribute to a project aimed at improving financial management accessibility.",
    ],
  },
  {
    id: "lingayas-volunteer",
    company: "Lingaya's Vidyapeeth",
    role: "Student Volunteer",
    duration: "Aug 2021 - Oct 2021",
    current: false,
    contributions: [
      "Acted as a student counsellor in the admission cell and placement department.",
      "Served as the primary point of contact between students and teachers, fostering clear communication and collaboration.",
    ],
  },
];
