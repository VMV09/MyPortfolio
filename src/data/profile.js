export const profile = {
  name: "Vishruth M V",
  title: "Software Engineer & AI Systems Engineer",
  email: "vishruth.mv10@gmail.com",
  linkedin: "https://www.linkedin.com/in/vishruth-mv-4482a11b6",
  github: "https://github.com/VMV09",
  cvUrl: "/cv.pdf",
  cgpa: "9.39/10.00",
  education: "B.N.M. Institute of Technology, Bengaluru, India",
  degree: "Bachelor of Engineering in Computer Science and Engineering",
  educationYears: "2022–2026",
  introduction: "I am a computer science engineer interested in intelligent computational systems, algorithmic optimisation, and the development of reliable AI systems. My work spans software engineering, applied research and the intersection of computational reasoning with real-world decision-making.",
  narrative: "My undergraduate studies in automata theory, compiler design, distributed systems and artificial intelligence shaped my interest in the mathematical and computational foundations of computer science. Through academic research and industrial engineering, I have become increasingly interested in how computational systems reason, optimise and make reliable decisions under uncertainty.",
  researchInterests: ["Intelligent computational systems", "Algorithmic optimisation", "Probabilistic modelling", "Computational reasoning", "Decision-making under uncertainty", "Reliable AI and agentic systems", "Evaluation of intelligent systems"],
};

export const publications = [
  {
    title: "Soft Alert Generation for student Dropout Mitigation and Proactive Management by Machine Learning Algorithms",
    authors: ["S. Geetha", "Spandana A. P.", "Vijay D.", "Vishruth M. V."],
    venue: "2025 International Conference on Intelligent and Innovative Technologies in Computing, Electrical and Electronics (IITCEE)",
    year: "2025", status: "Published · IEEE", doi: "10.1109/IITCEE64140.2025.10915221",
    summary: "Predictive modelling of student dropout risk to support early alerts and proactive intervention.",
  },
  {
    title: "Identifying Patterns and Trends in Campus Placement Data Using Machine Learning",
    authors: ["Raghavendra C. K.", "Smaran N. G.", "Spandana A. P.", "Vijay D.", "Vishruth M. V."],
    venue: "International Journal of Education and Management Engineering, 15(1), 10–24",
    year: "2025", status: "Published · Journal", doi: "10.5815/ijeme.2025.01.02",
    summary: "Investigation of campus placement patterns through predictive modelling and machine learning approaches.",
  },
];

export const experiences = [
  { period: "September 2026 – Present", role: "Software Engineer", company: "Cisco Systems India", logo: "/companies/cisco_logo.png", current: true, bullets: [
    "Identified, designed and developed automation products across Installed Base Analysis (IBA) workflows by analysing operational bottlenecks, fragmented processes and business requirements to improve renewal readiness and operational efficiency.",
    "Spearheaded AI enablement initiatives to empower Installed Base Analysts through structured prompt engineering, agentic engineering, reusable AI-enabled workflows and software, and collaborative knowledge-sharing mechanisms.",
  ] },
  { period: "May 2026 – September 2026", role: "Product Engineer", company: "DecisionX", logo: "/companies/decisionx.png", bullets: [
    "Contributed to an LLM and agent evaluation framework for systematically benchmarking model responses and agent workflows, improving reliability, reasoning quality and production readiness across enterprise use cases.",
    "Improved Spider 2.0 performance by strengthening multi-agent orchestration, contextual reasoning and database interaction capabilities for reliable execution across complex enterprise schemas.",
    "Built enterprise integrations, including a Salesforce connector, enabling AI workflows to access and operate on structured business data across external systems.",
  ] },
  { period: "August 2025 – December 2025", role: "Technical Intern – Automation & Data Systems", company: "Alstom Transport India Limited", logo: "/companies/alstom.png", bullets: [
    "Developed a production-ready Excel automation tool using Python, openpyxl and VBA, reducing data processing time by 50–60%.",
    "Built validation and reporting modules supporting data integrity in safety-critical railway signalling workflows across more than 100 projects.",
    "Improved tool compatibility and error handling, reducing macro-related failures by 80% and increasing overall system adoption.",
  ] },
  { period: "December 2024 – June 2025", role: "Project Intern", company: "Deputy Director – Bengaluru South, Department of Pre-University, Government of Karnataka", logo: "/companies/puboard.jpg", bullets: [
    "Designed and implemented administrative software managing data for over 400 colleges under SDLC guidelines, including Python and SQL data retrieval functions.",
    "Led requirement discovery and stakeholder alignment with government officers, translating operational requirements into technical deliverables.",
    "Designed test cases, debugged system errors and optimised data retrieval functions, reducing query latency by 60%.",
  ] },
];

export const competencyGroups = {
  Programming: ["Python", "SQL", "C++"],
  "Software engineering": ["Data structures and algorithms", "Object-oriented programming", "SDLC", "Agile development", "Testing", "Debugging", "Code review"],
  "Database engineering": ["MySQL", "PostgreSQL", "SQLite", "MongoDB", "Schema design", "Data modelling", "Database integration", "Query optimisation"],
  "Backend and systems": ["System design and microservices", "CRUD", "API design and versioning", "FastAPI", "Flask", "React", "Node.js", "RESTful APIs", "Authentication and authorisation", "Request validation", "Middleware", "System integration"],
  "DevOps and infrastructure": ["Docker", "Git", "GitHub Actions", "CI/CD", "AWS", "GCP", "Azure ML", "Server, serverless and on-premises deployment"],
  "AI systems": ["Machine learning", "NLP", "Autonomous agent development", "Intent resolution", "Reasoning systems", "Enterprise ontology engineering", "LLM evaluation", "Agent evaluation", "LangChain"],
  "Computational methods": ["Time-series forecasting", "Ensemble learning", "Dynamic programming", "Probabilistic modelling", "Pandas", "NumPy", "Matplotlib"],
};
