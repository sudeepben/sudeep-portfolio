export type SocialLink = {
  label: string;
  href: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string[];
};

export const profile = {
  name: "Benarjee Sudeep Sampath Pyla",
  marqueeName: "Benarjee Sudeep Sampath Pyla",
  portrait: "/assets/sudeep-hero-cutout.png",
  firstName: "Benarjee Sudeep Sampath",
  lastName: "Pyla",
  initials: "BP",
  role: "Data Science Graduate Student",
  heroRole: "AI / ML Builder & Data Storyteller",
  email: "sudeepsampathpb@gmail.com",
  resumeUrl: "/resume-placeholder.pdf",
  tagline: "I build things that think.",
  shortBio:
    "Graduate student at the University of Colorado Boulder, building AI, NLP, and data systems that turn information into better decisions.",
  bio:
    "I'm a graduate student at the University of Colorado Boulder, drawn to the space where data meets decision-making. My work sits at the intersection of machine learning, natural language processing, and data engineering, building systems that don't just process information, but understand it.",
  story:
    "From designing RAG-based AI chatbots to analyzing public sentiment with deep learning, I'm driven by one question: how can data tell a better story? My journey from India to Colorado taught me to stay curious, stay adaptable, and always build with purpose.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/benarjeesudeepsampathpyla/" },
    { label: "GitHub", href: "https://github.com/sudeepben" },
    { label: "Mail", href: "mailto:sudeepsampathpb@gmail.com" },
    { label: "Instagram", href: "https://www.instagram.com/walkedawhile/" },
    { label: "Blogger", href: "https://sudeepiterate.blogspot.com/" }
  ] satisfies SocialLink[],
  skills: [
    "Machine Learning",
    "Natural Language Processing",
    "Data Engineering",
    "Deep Learning",
    "RAG",
    "LangChain",
    "Python",
    "SQL",
    "Data Visualization",
    "Dashboarding"
  ],
  tools: ["FAISS", "Streamlit", "Excel", "Power BI", "MySQL", "GitHub", "X/Twitter Data", "Tableau"],
  techStack: [
    {
      category: "AI / Machine Learning",
      items: ["Machine Learning", "Deep Learning", "RAG", "NLP", "BiLSTM", "XGBoost"]
    },
    {
      category: "Data Engineering",
      items: ["Python", "SQL", "MySQL", "Data Pipelines", "Feature Engineering"]
    },
    {
      category: "AI Tooling",
      items: ["LangChain", "FAISS", "Streamlit", "Mistral LLM", "Semantic Search"]
    },
    {
      category: "Analytics & BI",
      items: ["Excel", "Power BI", "Data Visualization", "Dashboarding", "Customer Segmentation"]
    }
  ],
  experience: [
    {
      company: "LexTrack AI",
      role: "Data Science Intern",
      period: "Aug 2025 - Dec 2025",
      location: "Remote",
      summary: [
        "Developed end-to-end analytics workflows using live datasets to enhance business decision-making.",
        "Engineered data pipelines and performed feature engineering to prepare data for predictive analysis.",
        "Trained machine learning models to derive insights from dynamic datasets, supporting automation initiatives.",
        "Created generative AI workflows that transformed model outputs into actionable summaries and recommendations for internal stakeholders."
      ]
    },
    {
      company: "Amrita School of Engineering, Amritapuri Campus",
      role: "Undergraduate Research Assistant",
      period: "Oct 2023 - Feb 2024",
      location: "Kerala, India",
      summary: [
        "Collaborated closely with a professor on a semester-long research project analyzing public sentiment regarding the Agnipath Recruitment Scheme.",
        "Developed a hybrid BiLSTM-CNN-XGBoost sentiment analysis model utilizing X/Twitter data, achieving an impressive 84% accuracy.",
        "Co-authored a conference paper presented at ADCIS 2024, which was subsequently published by Springer."
      ]
    },
    {
      company: "Astragen",
      role: "Junior Data Engineer",
      period: "Dec 2023 - Apr 2024",
      location: "Vijayawada, India",
      summary: [
        "Designed database architecture using MySQL for multimedia application in schools.",
        "Developed backend APIs and data pipelines for user engagement tracking.",
        "Created automated monitoring dashboards for stakeholder decision-making."
      ]
    },
    {
      company: "EVE HealthCare",
      role: "Data Analyst Intern",
      period: "Jun 2023 - Sept 2023",
      location: "Remote",
      summary: [
        "Analyzed operational scheduling and capacity data to identify performance bottlenecks and exceptions.",
        "Developed Power BI dashboards and KPI reports for trend monitoring and outlier investigation.",
        "Provided clear business recommendations to support planning improvements and prioritize impactful issues."
      ]
    }
  ] satisfies ExperienceItem[]
};
