export type ProjectCategory = "Product" | "Brand" | "Experiment" | "System";

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  year: string;
  role: string;
  image: string;
  accent: string;
  links: {
    github?: string;
    live?: string;
  };
  problem: string;
  solution: string;
  features: string[];
  results: string[];
};

export const projects: Project[] = [
  {
    slug: "signal-dashboard",
    title: "Signal Dashboard",
    description:
      "A data-rich analytics surface for tracking product health, retention signals, and launch metrics.",
    category: "Product",
    tech: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
    year: "2026",
    role: "Frontend architecture, UI design, implementation",
    image: "Gradient dashboard preview",
    accent: "#69e8ff",
    links: {
      github: "https://github.com/your-username/signal-dashboard",
      live: "https://example.com"
    },
    problem:
      "Teams had product data spread across tools, making it hard to spot meaningful changes quickly.",
    solution:
      "I designed a dense but calm dashboard that prioritizes scanability, comparison, and drill-down actions.",
    features: [
      "Responsive metric panels",
      "Saved filter states",
      "Accessible chart summaries",
      "Keyboard-friendly table navigation"
    ],
    results: [
      "Reduced weekly reporting prep time",
      "Improved team visibility around launch impact",
      "Created a reusable analytics component kit"
    ]
  },
  {
    slug: "northstar-studio",
    title: "Northstar Studio",
    description:
      "A cinematic portfolio and booking site for a small creative studio with high-touch visual direction.",
    category: "Brand",
    tech: ["Next.js", "Framer Motion", "GSAP", "Lenis"],
    year: "2025",
    role: "Creative direction, motion, frontend build",
    image: "Editorial studio preview",
    accent: "#ff7a45",
    links: {
      github: "https://github.com/your-username/northstar-studio",
      live: "https://example.com"
    },
    problem:
      "The studio needed a memorable web presence that felt premium without sacrificing performance.",
    solution:
      "I built a fast, editorial site with full-screen opening moments, smooth reveal choreography, and focused conversion paths.",
    features: [
      "Cinematic landing sequence",
      "Animated case study grid",
      "Progressive image placeholder system",
      "Reduced-motion fallbacks"
    ],
    results: [
      "Improved perceived brand quality",
      "Made inquiry paths easier to find",
      "Kept the site deployable on a free static hosting path"
    ]
  },
  {
    slug: "orbit-components",
    title: "Orbit Components",
    description:
      "A compact design system starter with reusable controls, layout primitives, and interaction states.",
    category: "System",
    tech: ["React", "TypeScript", "Storybook", "Tailwind"],
    year: "2025",
    role: "Component design, accessibility, documentation",
    image: "Component grid preview",
    accent: "#b9ff66",
    links: {
      github: "https://github.com/your-username/orbit-components"
    },
    problem:
      "Product teams were repeatedly rebuilding basic interface patterns with inconsistent spacing and behavior.",
    solution:
      "I defined a lean component library with accessible defaults, predictable variants, and practical docs.",
    features: [
      "Button, input, card, modal, and navigation primitives",
      "Typed variant APIs",
      "Focus and hover state coverage",
      "Usage notes for designers and engineers"
    ],
    results: [
      "Faster prototype assembly",
      "More consistent UI behavior",
      "Clearer handoff between design and engineering"
    ]
  },
  {
    slug: "kinetic-playground",
    title: "Kinetic Playground",
    description:
      "A motion experiment exploring scroll physics, magnetic buttons, and tactile page transitions.",
    category: "Experiment",
    tech: ["GSAP", "Framer Motion", "Lenis", "CSS"],
    year: "2024",
    role: "Interaction design and prototype engineering",
    image: "Motion experiment preview",
    accent: "#f0f4ff",
    links: {
      live: "https://example.com"
    },
    problem:
      "Static portfolio sections can feel forgettable, especially when showcasing interaction-heavy frontend work.",
    solution:
      "I prototyped a scroll-led experience where the interface responds gently to pointer movement and viewport progress.",
    features: [
      "Magnetic call-to-action buttons",
      "Scroll-triggered project reveals",
      "Soft page transition shell",
      "Motion preferences respected"
    ],
    results: [
      "Established reusable animation utilities",
      "Validated tasteful motion patterns for portfolio storytelling",
      "Kept animation work independent from content data"
    ]
  }
];
