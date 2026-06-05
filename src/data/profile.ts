export type SocialLink = {
  label: string;
  href: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  summary: string;
};

export const profile = {
  // Replace these placeholder details with your real name, title, location, and story.
  name: "Sudeep Kumar",
  initials: "SK",
  role: "Creative Frontend Engineer",
  location: "Open to remote and hybrid work",
  email: "hello@example.com",
  resumeUrl: "/resume-placeholder.pdf",
  shortBio:
    "I design and build expressive digital products with crisp interfaces, thoughtful motion, and reliable frontend systems.",
  bio:
    "I am a frontend-focused developer who enjoys turning ambitious ideas into polished web experiences. My work sits at the intersection of interaction design, performance, accessibility, and practical engineering.",
  heroLines: ["Designing", "interfaces", "with motion"],
  availability: "Available for selected freelance and product roles",
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://linkedin.com/in/your-profile" },
    { label: "X", href: "https://x.com/your-handle" },
    { label: "Instagram", href: "https://instagram.com/your-handle" }
  ] satisfies SocialLink[],
  skills: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "GSAP",
    "Accessibility",
    "Design Systems",
    "Performance",
    "UX Prototyping"
  ],
  tools: ["Figma", "Vercel", "GitHub", "Linear", "Notion", "Postman"],
  experience: [
    {
      company: "Independent",
      role: "Frontend Developer",
      period: "2024 - Present",
      summary:
        "Building portfolio sites, product prototypes, and conversion-focused interfaces for early teams."
    },
    {
      company: "Studio Placeholder",
      role: "UI Engineer",
      period: "2022 - 2024",
      summary:
        "Partnered with designers to ship responsive web experiences with reusable components and motion systems."
    }
  ] satisfies ExperienceItem[]
};
