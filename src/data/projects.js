export const projects = [
  {
    id: "futurix",
    number: "01",
    modelCode: "M-FX // ARCHITECTURE",
    title: "FUTURIX",
    tagline: "Explore Your Future Before You Choose It",
    category: "AI CAREER INTELLIGENCE",
    summary: "An AI-powered career exploration platform built for students to evaluate academic streams, simulate real-world professions, and build checklist-driven milestones using local open-weight Gemma 4 models without commercial bias.",
    problemStatement: "Secondary school and undergraduate students face severe information asymmetry when selecting academic and career paths, pushed into streams by generic cutoffs without exposure to real workplace toolchains or structured free learning pathways.",
    solutionArchitecture: "A local-first dual-layer architecture pairing a responsive React/Tailwind frontend with a FastAPI backend running local Gemma 4 inference through Ollama for dynamic milestone roadmaps and simulation decisions.",
    features: [
      "AI Stream Selector: evaluating student subjects, aptitudes, and real-world interests",
      "Career Simulation Lab: interactive decision scenarios replicating actual daily work",
      "Personalized Milestones: exportable roadmaps with zero-cloud local storage privacy"
    ],
    individualContribution: "Lead Frontend Engineer & System Co-Architect. Designed the complete student dashboard, stream selector decision trees, browser state persistence, and Ollama inference integration.",
    techStack: ["React 19", "Vite", "Tailwind CSS", "FastAPI", "Gemma 4", "Ollama", "Python 3"],
    technologies: ["React 19", "Vite", "Tailwind CSS", "FastAPI", "Gemma 4", "Ollama", "Python 3"],
    githubUrl: "https://github.com/sandeepji11/Futurix",
    documentationUrl: "https://github.com/sandeepji11/Futurix#readme",
    demoUrl: "https://drive.google.com/file/d/1bLveNsrVN1iI02rBER9-1em7wJSng5JA/view?usp=sharing",
    demoLabel: "Project Deck",
    accentColor: "#38BDF8",
    specs: {
      latency: "Local Inference Engine",
      runtime: "Gemma 4 via Ollama",
      privacy: "Zero-Cloud Local Storage",
      status: "Production Repository"
    }
  },
  {
    id: "ghostcode",
    number: "02",
    modelCode: "M-GC // ARCHAEOLOGY",
    title: "GHOSTCODE",
    tagline: "Resurrect Forgotten Code with Local AI",
    category: "CODE ARCHAEOLOGY & MODERNIZATION",
    summary: "A privacy-centric, local-first code archaeology workspace. Developers paste legacy source or upload files up to 100KB to generate plain-language explanations, structural breakdowns, and safe modernization without cloud leakage.",
    problemStatement: "Enterprise software teams regularly inherit undocumented, legacy codebases with obsolete syntax. Engineers face downtime and regression risks reverse-engineering control flow, while proprietary policies forbid uploading source code to cloud AI APIs.",
    solutionArchitecture: "A desktop developer workspace combining Python 3 AST static analysis with local LLM inference. Statically computes cyclomatic metrics and routes AST prompts locally to Ollama for automated refactoring in an isolated sandbox.",
    features: [
      "Code Resurrection: summaries, function breakdown, and evidence-based legacy notes",
      "Code Archaeologist: execution flow, dependencies, and maintainability heuristics",
      "Modernization Lab: AI-guided modern refactoring with unexecuted sandboxing"
    ],
    individualContribution: "Sole Creator and Lead Engineer. Implemented the Python AST parser, cyclomatic calculation heuristics, responsive React UI, and prompt scaffolds converting legacy code to verified Python 3.",
    techStack: ["React", "Vite", "Tailwind CSS", "FastAPI", "Python 3 AST", "Gemma 4", "Ollama", "Lucide"],
    technologies: ["React", "Vite", "Tailwind CSS", "FastAPI", "Python 3 AST", "Gemma 4", "Ollama", "Lucide"],
    githubUrl: "https://github.com/sandeepji11/GhostCode",
    documentationUrl: "https://github.com/sandeepji11/GhostCode#readme",
    demoUrl: null,
    demoLabel: null,
    accentColor: "#38BDF8",
    specs: {
      privacy: "100% Offline AI",
      parser: "Python Standard AST",
      security: "Isolated Execution Sandbox",
      status: "Active Repository"
    }
  },
  {
    id: "lifelink",
    number: "03",
    modelCode: "M-LL // EMERGENCY TRIAGE",
    title: "LIFELINK AI",
    tagline: "Real-Time Emergency Response & Multi-Role Triage",
    category: "CRITICAL RESPONSE PLATFORM",
    summary: "A real-time emergency coordination network uniting 6 key stakeholders—Patients, Hospitals, Ambulances, Volunteers, Family, and Dispatchers—powered by live Groq AI triage and sub-second database synchronization.",
    problemStatement: "Emergency medical response suffers from communication friction between dispatchers, ERs, ambulances, and families. Critical minutes are lost to manual coordination and lack of hospital bed capacity visibility.",
    solutionArchitecture: "A distributed coordination ecosystem powered by Firebase Firestore for real-time state synchronization, paired with ultra-low latency Groq LLM inference for automated emergency severity triage and hospital routing.",
    features: [
      "Automated Severity Triage: sub-second emergency classification via Groq LLM",
      "Intelligent Hospital Bed Routing: real-time ER capacity and distance recommendations",
      "Multi-Role Realtime Sync: 6 synchronized dashboards with live Firestore subscriptions"
    ],
    individualContribution: "Core Frontend & Workflow Developer in a 5-member team. Built the emergency state synchronization workflows, patient SOS trigger interfaces, and Groq severity assessment API integration.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Firebase Firestore", "Groq AI", "Llama 3.1", "React Router"],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase Firestore", "Groq AI", "Llama 3.1", "React Router"],
    githubUrl: "https://github.com/sandeepji11/Lifelink-AI",
    documentationUrl: "https://github.com/sandeepji11/Lifelink-AI#readme",
    demoUrl: null,
    demoLabel: null,
    accentColor: "#38BDF8",
    specs: {
      speed: "Sub-Second Groq AI Triage",
      sync: "Firestore Realtime Database",
      coverage: "6-Role Ecosystem",
      status: "Sprint Prototype"
    }
  }
];
