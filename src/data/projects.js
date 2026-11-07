export const projects = [
  {
    id: "futurix",
    number: "01",
    modelCode: "M-FX // GEN 1",
    title: "Futurix",
    tagline: "Explore Your Future Before You Choose It",
    category: "AI CAREER INTELLIGENCE",
    summary: "An AI-powered career exploration platform built for students to evaluate academic streams, simulate real-world professions, and build checklist-driven milestones using local open-weight Gemma 4 models without commercial bias.",
    problemSolved: "Secondary school and undergraduate students face severe information asymmetry, pushed into streams by generic marks or coaching centers without understanding daily workplace toolchains, realistic pathways, or free skill resources.",
    features: [
      "AI Stream Selector evaluating student subjects, aptitudes, and passions",
      "Interactive Career Simulation placing students in workplace decision scenarios",
      "Personalized Career Roadmaps with checklist milestones & exportable transcripts",
      "Dream Job Skill Analyzer matching competencies against market demands",
      "Privacy-first architecture using local storage and Ollama inference"
    ],
    contribution: "Co-developed during Hacktoberfest 2026. Architected the responsive dark-navy frontend interface, student dashboard, stream selector workflows, and browser-local state synchronization with React and Tailwind CSS.",
    technologies: ["React 19", "Vite", "Tailwind CSS v4", "FastAPI", "Gemma 4", "Ollama", "Python"],
    githubUrl: "https://github.com/sandeepji11/Futurix",
    demoUrl: "https://drive.google.com/file/d/1bLveNsrVN1iI02rBER9-1em7wJSng5JA/view?usp=sharing",
    demoLabel: "View Project Deck",
    accentColor: "#00A3E0",
    gradient: "from-[#00A3E0]/20 via-[#0B1625]/60 to-[#05080D]",
    specs: {
      latency: "Local Inference",
      engine: "Gemma 4 (Ollama)",
      storage: "Zero-Cloud Local Storage",
      status: "Hacktoberfest 2026"
    }
  },
  {
    id: "ghostcode",
    number: "02",
    modelCode: "M-GC // ARCHAEOLOGY",
    title: "GhostCode",
    tagline: "Resurrect Forgotten Code with Local AI",
    category: "CODE ARCHAEOLOGY & MODERNIZATION",
    summary: "A privacy-centric, local-first code archaeology workspace. Developers paste legacy source or upload files up to 100KB to generate plain-language explanations, structural breakdowns, and safe modernization without cloud leakage.",
    problemSolved: "Older legacy software often outlives its original documentation. Engineers inheriting unfamiliar codebases need to safely analyze control flow, spot technical debt, and plan migrations without uploading sensitive company code to third-party cloud LLMs.",
    features: [
      "Code Resurrection: summaries, function breakdown, and evidence-based legacy notes",
      "Code Archaeologist: execution flow, dependencies, and maintainability heuristics",
      "Modernization Lab: AI-guided modern refactoring with unexecuted sandboxing",
      "Ghost Chat: interactive contextual Q&A on loaded source code",
      "Python 3 AST static metrics & Python 2 legacy demo migration tool"
    ],
    contribution: "Engineered as an independent local-first AI developer tool. Built the React + Tailwind UI, API integration with FastAPI, and structured prompts for local Gemma 4 inference through Ollama.",
    technologies: ["React", "Vite", "Tailwind CSS", "FastAPI", "Python 3 AST", "Gemma 4", "Ollama", "Lucide"],
    githubUrl: "https://github.com/sandeepji11/GhostCode",
    demoUrl: null,
    demoLabel: null,
    accentColor: "#8FC9F5",
    gradient: "from-[#8FC9F5]/20 via-[#0B1625]/60 to-[#05080D]",
    specs: {
      privacy: "100% Offline AI",
      parser: "Python Standard AST",
      security: "Untrusted Code Sandbox",
      status: "Active Repository"
    }
  },
  {
    id: "lifelink",
    number: "03",
    modelCode: "M-LL // RAPID RESPONSE",
    title: "LifeLink AI",
    tagline: "Real-Time Emergency Response & Multi-Role Triage",
    category: "CRITICAL RESPONSE PLATFORM",
    summary: "An emergency response network uniting 6 key stakeholders—Public Users, Hospitals, Ambulance Drivers, Volunteers, Family Members, and Command Centers—powered by live AI triage and real-time database synchronization.",
    problemSolved: "Emergency medical response is fractured by communication lag between dispatchers, crowded hospital ERs, and first responders, causing dangerous delays in critical patient handoffs.",
    features: [
      "AI Emergency Severity Detection (Critical / Moderate / Low) via Groq LLM",
      "Intelligent Hospital Bed & Distance Recommendation with explanatory reasoning",
      "Automated Volunteer Dispatch for low and moderate-severity first-aid cases",
      "Real-time synchronized status timeline between patients, family, and dispatchers",
      "Emergency SOS trigger with QR Medical ID profile lookup"
    ],
    contribution: "Built in an intensive 6-day sprint with a 5-member team. Collaborated on frontend modules, emergency state workflows, and integration with live Firestore sync and Groq AI inference.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase Firestore", "Groq AI", "Llama 3.1", "React Router"],
    githubUrl: "https://github.com/sandeepji11/Lifelink-AI",
    demoUrl: null,
    demoLabel: null,
    accentColor: "#00A3E0",
    gradient: "from-[#00A3E0]/20 via-[#0B1625]/60 to-[#05080D]",
    specs: {
      speed: "Sub-Second Groq AI",
      sync: "Firestore Realtime",
      coverage: "6-Role Ecosystem",
      status: "Sprint Prototype"
    }
  }
];

