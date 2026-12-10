export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
  thumbnail: string;
  status: "completed" | "in-progress";
}

export const projects: Project[] = [
  {
    id: "my-globe-guide",
    title: "My Globe Guide — Bespoke Luxury Travel",
    description:
      "Bespoke luxury travel and concierge platform featuring curated global itineraries, destination guides, and responsive booking flows.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/k234-spec/Travel-Tour-Guide",
    demoUrl: "https://travel-tour-guide-ten.vercel.app/",
    thumbnail: "/thumbnails/my-globe-guide.png",
    status: "completed",
  },
  {
    id: "talenvia-consulting",
    title: "Talenvia Consulting — Staffing & Recruitment",
    description:
      "Corporate web platform for a premier recruitment, IT, and pharma staffing consultancy in India with service verticals and candidate/client intake.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/k234-spec/Talenvia-Consulting",
    demoUrl: "https://tc-v2-main.vercel.app/",
    thumbnail: "/thumbnails/talenvia-consulting.png",
    status: "completed",
  },
  {
    id: "digital-marketing-with-sid",
    title: "Digital Marketing with Sid",
    description:
      "Conversion-focused digital marketing agency website built to turn online presence into measurable business growth with lead capture and service showcases.",
    stack: ["Next.js", "React", "Tailwind CSS", "SEO"],
    githubUrl: "https://github.com/k234-spec/digitalmarketingwithsid.com",
    demoUrl: "https://www.digitalmarketingwithsid.com/",
    thumbnail: "/thumbnails/digital-marketing-with-sid.png",
    status: "completed",
  },
];
