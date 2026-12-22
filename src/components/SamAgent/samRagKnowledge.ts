import { KnowledgeItem, QuickPrompt } from './samTypes';
import { contactInfo } from '../ContactInfo';

export const quickPrompts: QuickPrompt[] = [
  { label: 'Featured Projects', query: 'What are Sachin’s best projects and what did he build?' },
  { label: 'Technical Stack', query: 'What technologies, frameworks, and programming languages does Sachin use?' },
  { label: 'Work & Internships', query: 'Tell me about Sachin’s work experience and internships.' },
  { label: 'Resume & Education', query: 'Can you summarize Sachin’s resume and education?' },
  { label: 'Contact & Hire', query: 'Is Sachin available for hire and how do I contact him?' },
];

export const sachinKnowledgeBase: KnowledgeItem[] = [
  {
    id: 'identity-bio',
    category: 'about',
    keywords: [
      'who is', 'about', 'sachin', 'kumar', 'vishwakarma', 'bio', 'intro', 'yourself',
      'background', 'person', 'profile', 'summary', 'developer', 'overview'
    ],
    title: 'Sachin Kumar Vishwakarma - Profile & Background',
    content: `Sachin Kumar Vishwakarma is a Full Stack Software Developer and Computer Science Engineering student from Jharkhand, India. He specializes in building high-performance web and mobile applications using React, Node.js, Express, MySQL, and .NET Core, with a strong focus on clean software architecture and intuitive interfaces.`,
    detailedAnswers: [
      `**Sachin Kumar Vishwakarma** is a Full Stack Software Developer and Computer Science Engineering student based in Jharkhand, India.\n\nKey Highlights:\n- **Full-Stack Engineering**: Skilled across modern frontend (React, Next.js, TypeScript, Tailwind CSS) and backend ecosystems (Node.js, Express, MySQL, MongoDB, .NET Core).\n- **Production Experience**: Completed 2 software developer internships at Eimple Labs working on React and Node.js.\n- **Software Builds**: Built 10+ software systems, including enterprise ERP systems, mobile apps, and interactive web platforms.\n- **Engineering Focus**: Clean component architecture, low-latency APIs, and scalable design.`,
    ],
    suggestedActions: [
      { label: 'View Projects', actionType: 'scroll', target: 'projects' },
      { label: 'Download Resume (PDF)', actionType: 'download', target: '/SachinVishw.pdf' },
      { label: 'Contact Sachin', actionType: 'scroll', target: 'contact' },
    ],
  },
  {
    id: 'skills-stack',
    category: 'skills',
    keywords: [
      'skills', 'tech stack', 'technologies', 'tools', 'languages', 'react', 'node', 'javascript',
      'typescript', 'next.js', 'nextjs', 'tailwind', 'redux', 'material ui', 'express', 'dotnet',
      '.net', 'c#', 'mysql', 'mongodb', 'docker', 'aws', 'git', 'github', 'apis', 'rest api', 'backend', 'frontend'
    ],
    title: 'Technical Arsenal & Skillset',
    content: `Sachin's technical stack:
- Frontend: React.js, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Framer Motion, Redux Toolkit, Material UI, HTML5 Canvas.
- Backend: Node.js, Express.js, .NET Core, C#, MySQL, MongoDB, RESTful APIs, JWT Authentication, MVC Architecture.
- Tools & Cloud: Git, GitHub, Docker, AWS (Basics), Postman, Figma, Vercel, Android SDK.`,
    detailedAnswers: [
      `**Technical Stack & Competencies**:\n\n**Frontend Architecture:**\n- React.js & Next.js (Component modularity, SSR, rendering optimization)\n- TypeScript & Modern JavaScript (ES6+)\n- Tailwind CSS & Framer Motion (Responsive layout & fluid interaction)\n- Redux Toolkit & Material UI (State management & design systems)\n\n**Backend & Data Layer:**\n- Node.js & Express.js (REST micro-endpoints, MVC architecture)\n- .NET Core & C# (Enterprise APIs and services)\n- MySQL & MongoDB (Relational data modeling, indexing, and query optimization)\n- JWT Authentication & REST Security (Role-based access control and payload validation)\n\n**Tooling & DevOps:**\n- Git, GitHub, Docker, AWS, Postman, Figma, Vercel, Android SDK.`,
    ],
    suggestedActions: [
      { label: 'View Skills Section', actionType: 'scroll', target: 'skills' },
      { label: 'Inspect GitHub Repositories', actionType: 'link', target: 'https://github.com/SachiinVishwakarma' },
    ],
  },
  {
    id: 'experience-internships',
    category: 'experience',
    keywords: [
      'experience', 'internship', 'intern', 'eimple labs', 'eimple', 'work history', 'job',
      'career', 'role', 'company', 'work', 'contributions', 'responsibilities'
    ],
    title: 'Work Experience & Internships at Eimple Labs',
    content: `Sachin's professional software engineering experience:
1. React Developer Intern at Eimple Labs (June 2025 – Present, Remote):
   - Engineered modular, reusable React UI components following atomic design.
   - Implemented Redux Toolkit state slices for asynchronous global data synchronization.
   - Integrated typed REST API endpoints and optimized Core Web Vitals.
2. Node.js Developer Intern at Eimple Labs (June 2024 – May 2025, Remote):
   - Built scalable RESTful micro-endpoints with Express.js and MVC patterns.
   - Implemented tokenized JWT authentication and RBAC middleware.
   - Designed and indexed relational MySQL schemas.`,
    detailedAnswers: [
      `**Professional Work Experience**:\n\n**1. React Developer Intern — Eimple Labs** *(June 2025 – Present | Remote)*\n- Architected production frontend applications using ReactJS, Material UI, and Redux Toolkit.\n- Built modular, reusable components adhering to atomic design standards.\n- Integrated typed REST endpoints and optimized Core Web Vitals and render cycles.\n\n**2. Node.js Developer Intern — Eimple Labs** *(June 2024 – May 2025 | Remote)*\n- Engineered secure RESTful micro-endpoints and MVC backend structures.\n- Implemented tokenized JWT authentication and role-based access control (RBAC).\n- Designed relational MySQL schemas and tuned query performance for concurrency.`,
    ],
    suggestedActions: [
      { label: 'View Career Timeline', actionType: 'scroll', target: 'experience' },
      { label: 'LinkedIn Profile', actionType: 'link', target: 'https://linkedin.com/in/SachiinVishwakarma' },
    ],
  },
  {
    id: 'projects-portfolio',
    category: 'projects',
    keywords: [
      'projects', 'project', 'built', 'portfolio', 'funfinity', 'gamehub', 'academic erp',
      'campus erp', 'kriyahub', 'task os', 'ai research', 'commonsense', 'apps', 'work'
    ],
    title: 'Featured Projects by Sachin',
    content: `Featured engineering projects:
1. FUNFINITY GAMING HUB: Modern web gaming platform built with React, Vite, Tailwind CSS, Canvas. Live at https://fun-finity.vercel.app.
2. ACADEMIC CAMPUS ERP: Institutional management system with role-based JWT auth, student records, fee tracking using React, Node.js, Express, MongoDB.
3. KRIYAHUB TASK OS: Native Android productivity application with offline persistence built with React Native.
4. COMMONSENSE AI RESEARCH: Natural language reasoning exploration evaluating transformer benchmarks with Python & TensorFlow.`,
    detailedAnswers: [
      `**Featured Engineering Projects**:\n\n**1. Funfinity Gaming Hub**\n- Web-based browser gaming platform featuring instant loading, dynamic category filtering, and Canvas rendering.\n- Tech: React, Vite, Tailwind CSS, HTML5 Canvas.\n- Status: Deployed live on Vercel.\n\n**2. Academic Campus ERP**\n- Institutional administrative ecosystem featuring role-based JWT access control, attendance tracking, and grading.\n- Tech: React, Node.js, Express.js, MongoDB, REST APIs.\n\n**3. KriyaHub Task OS**\n- Android productivity task management application with offline caching and gesture-based workflows.\n- Tech: React Native, JavaScript, Android SDK.\n- Status: Standalone APK available.\n\n**4. Commonsense AI Research**\n- Natural language inference study testing transformer architectures against structured reasoning benchmarks.\n- Tech: Python, TensorFlow, NLP.`,
    ],
    suggestedActions: [
      { label: 'Explore Projects Section', actionType: 'scroll', target: 'projects' },
      { label: 'Open Funfinity Live Demo', actionType: 'link', target: 'https://fun-finity.vercel.app' },
      { label: 'Download KriyaHub APK', actionType: 'download', target: '/kriyahub.apk' },
    ],
  },
  {
    id: 'education-academics',
    category: 'education',
    keywords: [
      'education', 'college', 'university', 'btech', 'b.tech', 'degree', 'study', 'student',
      'ybn', 'ybn university', 'computer science', 'cse', 'academics', 'graduation'
    ],
    title: 'Education & Academic Background',
    content: `Sachin is pursuing a Bachelor of Technology (B.Tech) in Computer Science & Engineering at YBN University (2023 – Present). Focus areas include algorithms, system design, database architecture, and full-stack software development.`,
    detailedAnswers: [
      `**Academic Background**:\n\n- **Degree**: Bachelor of Technology (B.Tech) in Computer Science and Engineering\n- **Institution**: YBN University, Jharkhand, India\n- **Duration**: 2023 – Present\n- **Coursework**: Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, Software Architecture, and Distributed Web Engineering.`,
    ],
    suggestedActions: [
      { label: 'Download Resume (PDF)', actionType: 'download', target: '/SachinVishw.pdf' },
      { label: 'View About Section', actionType: 'scroll', target: 'about' },
    ],
  },
  {
    id: 'contact-availability-hire',
    category: 'contact',
    keywords: [
      'contact', 'hire', 'available', 'availability', 'email', 'phone', 'whatsapp', 'call',
      'reach', 'freelance', 'job', 'opportunity', 'remote', 'location', 'salary', 'rates',
      'interview', 'connect', 'social', 'linkedin', 'github', 'instagram'
    ],
    title: 'Contact Information & Availability',
    content: `Sachin is available for Full-Time Software Engineering roles, Internships, and Project Contracts.
Contact Details:
- Email: sachinvishw193@gmail.com
- Phone / WhatsApp: +91 7209823085
- Location: Jharkhand, India (IST UTC+5:30)
- Response SLA: Within 2 hours
- Social Profiles: GitHub (SachiinVishwakarma), LinkedIn (SachiinVishwakarma), Instagram (imsachiiin).`,
    detailedAnswers: [
      `**Contact Details & Availability**:\n\n**Availability**: Open for Full-Time Engineering Roles, Hybrid/Remote Positions, and Freelance Projects.\n**Average Response Time**: Under 2 hours.\n\n**Direct Channels**:\n- Email: [sachinvishw193@gmail.com](mailto:sachinvishw193@gmail.com)\n- WhatsApp / Phone: [+91 7209823085](https://wa.me/917209823085)\n- LinkedIn: [linkedin.com/in/SachiinVishwakarma](https://linkedin.com/in/SachiinVishwakarma)\n- GitHub: [github.com/SachiinVishwakarma](https://github.com/SachiinVishwakarma)\n- Location: Jharkhand, India (IST / UTC+5:30)`,
    ],
    suggestedActions: [
      { label: 'Direct Connect Hub', actionType: 'scroll', target: 'contact' },
      { label: 'Send Email', actionType: 'link', target: `mailto:${contactInfo.email}` },
      { label: 'WhatsApp Message', actionType: 'link', target: 'https://wa.me/917209823085' },
    ],
  },
  {
    id: 'sam-identity',
    category: 'about',
    keywords: [
      'who are you', 'what are you', 'sam', 'your name', 'robot', 'ai', 'bot', 'assistant'
    ],
    title: 'About Sam (Portfolio Assistant)',
    content: `Sam is Sachin's interactive portfolio assistant, trained on Sachin's resume, technical skills, projects, work experience, and availability.`,
    detailedAnswers: [
      `**Hello. I am Sam**, Sachin's portfolio assistant.\n\nI have access to Sachin's complete verified profile — including his **resume, work experience at Eimple Labs, project builds, technical stack, and direct contact channels**.\n\nYou can ask about:\n- Technical skills and frameworks\n- Details on specific projects (Funfinity, Academic ERP, KriyaHub)\n- Professional experience and responsibilities at Eimple Labs\n- Availability for full-time roles or freelance contracts`,
    ],
    suggestedActions: [
      { label: 'Top Projects', actionType: 'query', target: 'What are Sachin’s best projects and what did he build?' },
      { label: 'Contact Details', actionType: 'query', target: 'How can I contact Sachin directly?' },
    ],
  },
];

// Intelligent RAG Search Engine
export function querySamRag(userQuery: string): {
  answer: string;
  sources: string[];
  actions: { label: string; actionType: 'scroll' | 'link' | 'download' | 'query'; target: string }[];
} {
  const cleanQuery = userQuery.toLowerCase().trim();

  // 1. Check for quick conversational greetings
  const greetings = ['hi', 'hello', 'hey', 'hii', 'hiii', 'hola', 'sup', 'yo', 'good morning', 'good evening', 'namaste'];
  if (greetings.includes(cleanQuery) || cleanQuery.startsWith('hi sam') || cleanQuery.startsWith('hello sam')) {
    return {
      answer: `**Hello and welcome to Sachin's portfolio.**\n\nI am **Sam**, Sachin's assistant. I have reviewed all of Sachin's resume, work history, projects, and technical skills. How can I help you today?\n\nFeel free to ask about his background, explore specific projects, or inquire about open roles.`,
      sources: ['Sachin Portfolio Overview'],
      actions: [
        { label: 'Top Projects', actionType: 'query', target: 'What are Sachin’s best projects and what did he build?' },
        { label: 'Tech Stack', actionType: 'query', target: 'What technologies does Sachin use?' },
        { label: 'Hire Sachin', actionType: 'query', target: 'Is Sachin available for hire and how do I contact him?' },
      ],
    };
  }

  // 2. Score knowledge base items using weighted token matching & keyword density
  const queryTokens = cleanQuery.split(/[\s,?.!-]+/).filter((t) => t.length > 1);

  let bestMatch: KnowledgeItem | null = null;
  let highestScore = 0;

  for (const item of sachinKnowledgeBase) {
    let score = 0;

    // Direct keyword matches
    for (const kw of item.keywords) {
      if (cleanQuery.includes(kw)) {
        score += kw.length > 4 ? 6 : 4;
      }
    }

    // Token frequency in title and content
    for (const token of queryTokens) {
      if (item.title.toLowerCase().includes(token)) score += 3;
      if (item.content.toLowerCase().includes(token)) score += 1.5;
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  }

  // 3. If a high-confidence match is found
  if (bestMatch && highestScore >= 3) {
    const randomAnswer = bestMatch.detailedAnswers[Math.floor(Math.random() * bestMatch.detailedAnswers.length)];
    return {
      answer: randomAnswer,
      sources: [bestMatch.title],
      actions: bestMatch.suggestedActions || [],
    };
  }

  // 4. Default comprehensive fallback answer
  return {
    answer: `Here is the relevant information regarding **"${userQuery}"**:\n\nSachin Kumar Vishwakarma is a **Full Stack Developer** specializing in high-performance web and mobile systems with **React, Node.js, Express, MySQL, MongoDB, and .NET Core**.\n\nHe has completed software engineering internships at **Eimple Labs** and built systems including **Funfinity Gaming Hub**, **Academic Campus ERP**, and **KriyaHub Task OS**.\n\nWould you like more details on a specific project, technical skill, or resume download?`,
    sources: ['Sachin Comprehensive Knowledge Base'],
    actions: [
      { label: 'View Projects', actionType: 'scroll', target: 'projects' },
      { label: 'Tech Stack', actionType: 'scroll', target: 'skills' },
      { label: 'Contact Sachin', actionType: 'scroll', target: 'contact' },
      { label: 'Download Resume (PDF)', actionType: 'download', target: '/SachinVishw.pdf' },
    ],
  };
}

