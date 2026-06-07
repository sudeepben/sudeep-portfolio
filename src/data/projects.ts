export type ProjectCategory = "AI / NLP" | "Research" | "Data Analytics" | "Virtual Internship";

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
    slug: "rare",
    title: "RARE",
    description:
      "AI chatbot that answers renter rights questions for Colorado international students using legal PDFs.",
    category: "AI / NLP",
    tech: ["Python", "LangChain", "RAG", "FAISS", "Streamlit"],
    year: "2026",
    role: "AI chatbot design, retrieval pipeline, Streamlit interface",
    image: "RARE legal assistant",
    accent: "#ff7a2f",
    links: {
      github: "https://github.com/your-username/rare"
    },
    problem:
      "Colorado international students needed a simpler way to find reliable renter rights answers from dense legal PDFs.",
    solution:
      "Built using LangChain and Mistral LLM with semantic search via FAISS for context-aware responses. Developed an interactive Streamlit UI and applied RAG to ensure accurate, grounded answers.",
    features: [
      "Legal PDF ingestion",
      "Semantic retrieval with FAISS",
      "RAG-based answer grounding",
      "Streamlit chatbot interface"
    ],
    results: [
      "Delivered clearer renter-rights answers",
      "Reduced friction for international students",
      "Created a grounded chatbot workflow for legal context"
    ]
  },
  {
    slug: "sentiment-analysis",
    title: "Sentiment Analysis",
    description:
      "Hybrid deep learning model analyzing public sentiment on India's Agnipath Scheme with 84% accuracy.",
    category: "Research",
    tech: ["Python", "Deep Learning", "NLP", "BiLSTM", "XGBoost"],
    year: "2024",
    role: "Research, modeling, evaluation, paper co-author",
    image: "Sentiment research model",
    accent: "#ff7a2f",
    links: {
      live: "https://example.com/read-paper"
    },
    problem:
      "Public sentiment around the Agnipath Scheme needed a structured, data-driven analysis using social media data.",
    solution:
      "Developed a BiLSTM-CNN and XGBoost ensemble to analyze Twitter data. Research findings were presented at ADCIS 2024 International Conference.",
    features: [
      "X/Twitter data processing",
      "Hybrid BiLSTM-CNN model",
      "XGBoost ensemble layer",
      "Conference-ready research findings"
    ],
    results: [
      "Achieved 84% sentiment classification accuracy",
      "Presented at ADCIS 2024",
      "Published through Springer proceedings"
    ]
  },
  {
    slug: "newslens-ai",
    title: "NewsLens AI",
    description:
      "AI-powered news aggregation and analysis platform for smarter, bias-aware news consumption.",
    category: "AI / NLP",
    tech: ["AI", "NLP", "Python", "News Analytics"],
    year: "2025",
    role: "AI workflow, summarization, analysis platform",
    image: "NewsLens AI",
    accent: "#ff7a2f",
    links: {
      live: "https://example.com"
    },
    problem:
      "News readers need better context, summarization, and bias-aware signals while consuming large volumes of articles.",
    solution:
      "Built an intelligent news platform that leverages AI to aggregate, summarize, and analyze news articles, helping users stay informed with reduced bias and enhanced context.",
    features: ["News aggregation", "AI summarization", "Context enrichment", "Bias-aware analysis"],
    results: [
      "Improved news discovery",
      "Reduced information overload",
      "Created a smarter news analysis workflow"
    ]
  },
  {
    slug: "air-quality-analysis",
    title: "Air Quality Analysis",
    description:
      "Data-driven analysis of air quality patterns to identify pollution trends and environmental insights.",
    category: "Data Analytics",
    tech: ["Python", "Data Analysis", "Visualization", "Environmental Data"],
    year: "2024",
    role: "Data analysis, visualization, statistical insight generation",
    image: "Air quality trends",
    accent: "#ff7a2f",
    links: {
      live: "https://example.com"
    },
    problem:
      "Air quality data needed to be explored for patterns, seasonal trends, and pollution indicators.",
    solution:
      "Analyzed air quality datasets to uncover pollution patterns, seasonal trends, and key contributing factors. Applied data visualization and statistical methods to present actionable environmental insights.",
    features: [
      "Pollution pattern analysis",
      "Seasonal trend exploration",
      "Environmental data visualization",
      "Statistical summaries"
    ],
    results: [
      "Identified environmental insights",
      "Presented actionable air-quality trends",
      "Built a reusable analysis workflow"
    ]
  },
  {
    slug: "kpmg-au-data-analytics",
    title: "KPMG AU Data Analytics Virtual Internship",
    description:
      "Completed a KPMG AU Data Analytics job simulation on Forage, focused on customer targeting, data quality assessment, analysis, and dashboard development.",
    category: "Virtual Internship",
    tech: ["Excel", "Data Analysis", "Dashboarding", "Data Visualization", "Customer Segmentation"],
    year: "2024",
    role: "Data quality assessment, segmentation, dashboard development",
    image: "KPMG AU analytics",
    accent: "#ff7a2f",
    links: {
      live: "https://example.com"
    },
    problem:
      "Customer data needed to be assessed and analyzed to identify high-value customer segments and support business recommendations.",
    solution:
      "Assessed data quality and completeness, analyzed customer data based on demographics and attributes, and developed dashboards to communicate insights.",
    features: [
      "Customer segmentation",
      "Data quality assessment",
      "Dashboard development",
      "Recommendation framing"
    ],
    results: [
      "Strengthened data analytics skills",
      "Practiced business problem-solving",
      "Presented data-driven recommendations"
    ]
  }
];
