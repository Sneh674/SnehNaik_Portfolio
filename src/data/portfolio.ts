/**
 * Portfolio content — sourced from Sneh_Naik_Resume.pdf
 * Update social links below if needed.
 */

export const site = {
  name: "Sneh Naik",
  title: "Full-Stack Developer & ML Engineer",
  tagline:
    "Building full-stack web apps, cross-platform mobile experiences, and AI-powered products — from MERN backends to deep learning at scale.",
  email: "snehnaik674@gmail.com",
  phone: "(+91) 9825370674",
  location: "College Station, USA",
  availability: "Open to internships & full-time roles",
  resumeUrl: "/Sneh_Naik_Resume.pdf",
  photoUrl: "/Sneh_Casual_Photo.jpg",
};

export const social = {
  github: "https://github.com/Sneh674", // e.g. https://github.com/yourusername
  linkedin: "https://www.linkedin.com/in/sneh-naik-110773234/", // e.g. https://linkedin.com/in/yourprofile
  leetcode: "https://leetcode.com/u/Sneh674/", // e.g. https://leetcode.com/yourusername
};

export const about = {
  paragraphs: [
    "I'm a B.Tech student in Information and Communication Technology at Pandit Deendayal Energy University, passionate about full-stack development and machine learning. I enjoy shipping products end-to-end — from React Native apps on the Play Store to RAG-powered AI assistants.",
    "I've interned at ISRO's Space Applications Centre on SAR-based building detection, built production apps at Kapidhwaj AI, and optimized MERN APIs at Gateway Corp. I also published research on ML-based classroom attendance (AutoCAS) and lead digital marketing for GeeksforGeeks at PDEU.",
  ],
  highlights: [
    { label: "CGPA (6th sem)", value: "9.43" },
    { label: "Internships", value: "3" },
    { label: "Live projects", value: "3+" },
  ],
};

export const experience = [
  {
    role: "Machine Learning Research Intern",
    company: "Space Applications Centre — ISRO",
    location: "Ahmedabad, India",
    period: "Jan 2026 — May 2026",
    description:
      "AI-based building detection using SAR satellite imagery and deep learning pipelines.",
    highlights: [
      "Developed building detection system using SAR satellite data and Convolutional-LSTM networks",
      "Automated large-scale data collection and preprocessing via ISRO APIs",
      "Created structured datasets and optimized deep learning workflows for improved detection accuracy",
    ],
    tech: ["Python", "Deep Learning", "ConvLSTM", "SAR", "Pytorch", "Image Processing"],
  },
  {
    role: "App Developer",
    company: "Kapidhwaj AI",
    location: "Gandhinagar, India",
    period: "May 2025 — Jul 2025",
    description:
      "Cross-platform security camera streaming app for 100+ users on Android and iOS.",
    highlights: [
      "Built React Native app for live streaming of security cameras to 100+ users",
      "Integrated backend APIs and optimized UI for seamless Android and iOS experience",
      "Reduced app load time by 20% and published on Google Play Store",
    ],
    tech: ["React Native", "REST APIs", "Android", "iOS", "PostgreSQL", "Docker"],
  },
  {
    role: "Web Developer",
    company: "Gateway Corp",
    location: "Ahmedabad, India",
    period: "Dec 2024 — Jan 2025",
    description:
      "Full-stack web development with the MERN stack and TypeScript in cross-functional teams.",
    highlights: [
      "Developed and maintained full-stack applications using MERN and TypeScript",
      "Improved RESTful APIs with Node.js and Express, cutting average response time from 800ms to under 450ms",
      "Built logging and error-handling middleware, improving debugging and reducing API downtime by 30%",
    ],
    tech: ["TypeScript", "React", "Node.js", "Express", "MongoDB"],
  },
];

export const education = [
  {
    degree: "B.Tech — Information and Communication Technology",
    school: "Pandit Deendayal Energy University (PDEU)",
    location: "Gandhinagar, India",
    period: "2022 — 2026",
    details: "CGPA: 9.43 / 10.0",
    achievements: [
      "Core Member, Digital Marketing — GeeksforGeeks Society (Aug 2024 — May 2025)",
    ],
  },
  {
    degree: "Class XII (CBSE)",
    school: "Udgam School for Children",
    location: "Ahmedabad, India",
    period: "2022",
    details: "Score: 89.6%",
    achievements: [],
  },
];

export const projects = [
  {
    title: "AI-Powered Notes Assistant",
    description:
      "Secure notes app with authentication and a RAG-based AI agent using Hugging Face, transformer models, vector embeddings, and cosine similarity for intelligent Q&A over your notes.",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "RAG", "Hugging Face"],
    links: { live: "https://notesam.vercel.app/", github: "" },
    featured: true,
  },
  {
    title: "Books Management System",
    description:
      "Full-stack MERN platform to upload and share books with Multer and Cloudinary, JWT auth, dynamic search, sorting, and RESTful APIs.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "JWT"],
    links: { live: "https://book-frontend-nlvi.onrender.com/", github: "" },
    featured: true,
  },
  {
    title: "Cash Flow Tracker",
    description:
      "MERN platform for tracking income, expenses, and savings with categorized MongoDB schemas and JWT authentication.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    links: { live: "https://cash-flow-tracker.netlify.app/", github: "" },
    featured: true,
  },
];

export const skills = {
  languages: [
    "JavaScript",
    "TypeScript",
    "Java",
    "Python",
    "HTML",
    "CSS",
  ],
  frontend: ["React", "React Native", "Next.js"],
  backend: ["Node.js", "Express.js", "REST APIs"],
  data: ["MongoDB", "MySQL", "Machine Learning", "Deep Learning", "Pytorch", "TensorFlow"],
  tools: ["Git", "GitHub", "VS Code", "Postman", "Anaconda", "Power BI", "Docker"],
};

export const certificates = [
  {
    title: "Supervised Machine Learning",
    issuer: "Stanford University & DeepLearning.AI",
    url: "https://coursera.org/share/4feab8fa97d2caa34d233533163d7289",
  },
  {
    title: "Advanced Learning Algorithms",
    issuer: "Stanford University & DeepLearning.AI",
    url: "https://coursera.org/share/3995cce722bc130236b1cac5a3bab8b4",
  },
  {
    title: "Complete Guide to Power BI for Data Analysts",
    issuer: "Microsoft Press",
    url: "https://www.linkedin.com/learning/certificates/63f6e94e78444a6507f9474d1f46bbff04df0eb079b85f6c40252f7300857274?trk=share_certificate",
  },
];

export const leadership = [
  {
    role: "Core Member, Digital Marketing",
    organization: "GeeksforGeeks Society, PDEU",
    period: "Aug 2024 — May 2025",
    description:
      "Managed digital marketing strategies, social media, and event promotions to increase society outreach.",
  },
];

export const achievements = [
  {
    title: "AutoCAS: Automated Classroom Attendance System",
    description:
      "Published research on an ML-based attendance system using CNNs for facial recognition, achieving ~92% accuracy.",
    url: "",
    tags: ["Machine Learning", "CNN", "Research Paper"],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
