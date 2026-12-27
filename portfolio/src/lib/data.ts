import type { Project, Achievement, Certification, Experience, BlogPost } from "@/types";

export const PERSONAL_INFO = {
  name: "Purushotham B J",
  title: "Cloud Engineer • DevOps Engineer • Software Engineer",
  tagline: "Building Scalable Cloud-Native Applications, Distributed Systems, and Modern DevOps Infrastructure.",
  email: "purushothambj3@gmail.com",
  phone: "+91 9535544604",
  location: "Mandya, Karnataka, India",
  linkedin: "https://linkedin.com/in/purushotham-bj-6157b8308",
  github: "https://github.com/Purushotham-BJ",
  university: "The National Institute of Engineering (NIE), Mysuru",
  degree: "Bachelor of Engineering in Computer Science & Engineering",
  cgpa: "9.18",
  expectedGraduation: "May 2027",
};

export const STATS = [
  { label: "CGPA", value: 9.18, suffix: "/10", decimals: 2 },
  { label: "LeetCode Problems", value: 150, suffix: "+", decimals: 0 },
  { label: "Projects Built", value: 3, suffix: "+", decimals: 0 },
  { label: "Leadership Roles", value: 2, suffix: "+", decimals: 0 },
];

export const SKILLS_DATA = {
  Languages: [
    { name: "Java", level: 85 },
    { name: "JavaScript (ES6+)", level: 82 },
    { name: "SQL", level: 78 },
    { name: "HTML5", level: 90 },
    { name: "CSS3", level: 85 },
  ],
  Frameworks: [
    { name: "Spring Boot", level: 75 },
    { name: "React.js", level: 80 },
    { name: "Node.js", level: 82 },
    { name: "Express.js", level: 80 },
    { name: "Tailwind CSS", level: 88 },
  ],
  "Cloud & DevOps": [
    { name: "AWS EC2 / S3 / IAM", level: 78 },
    { name: "Docker", level: 80 },
    { name: "Kubernetes", level: 72 },
    { name: "Jenkins", level: 75 },
    { name: "GitHub Actions", level: 78 },
    { name: "CI/CD Pipelines", level: 77 },
  ],
  Databases: [
    { name: "MongoDB", level: 82 },
    { name: "MySQL", level: 78 },
  ],
  "Core Concepts": [
    { name: "Distributed Systems", level: 75 },
    { name: "Microservices", level: 78 },
    { name: "REST APIs", level: 85 },
    { name: "System Design", level: 72 },
    { name: "Computer Networks", level: 75 },
    { name: "DSA", level: 80 },
    { name: "OOP", level: 88 },
  ],
  Tools: [
    { name: "Git", level: 88 },
    { name: "GitHub", level: 88 },
    { name: "VS Code", level: 92 },
    { name: "Thunder Client", level: 80 },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "sdls",
    title: "Smart Distributed Logging & Failure Analysis System",
    description:
      "Architected a microservice-based distributed logging and failure analysis platform enabling centralized observability across services. Built end-to-end CI/CD pipelines and implemented real-time monitoring with automated failure detection.",
    features: [
      "Docker Containerization",
      "Kubernetes Orchestration",
      "Jenkins CI/CD Pipeline",
      "Centralized Log Aggregation",
      "Automated Failure Detection",
      "Real-Time Monitoring Dashboard",
    ],
    technologies: ["Docker", "Jenkins", "Kubernetes", "MongoDB", "Python Flask"],
    github: "https://github.com/Purushotham-BJ/sdls-devops-project",
    category: "DevOps",
    featured: true,
  },
  {
    id: "nie-nexus",
    title: "NIE Nexus – Cloud-Based Academic Management System",
    description:
      "Designed and deployed a cloud-hosted academic management platform on AWS EC2 with IAM role-based security policies. Engineered secure JWT authentication and RBAC for 500+ potential users including students, faculty, and admins.",
    features: [
      "AWS EC2 Cloud Deployment",
      "AWS S3 Document Storage",
      "AWS IAM Security Policies",
      "JWT Authentication & RBAC",
      "Attendance Tracking Module",
      "Placement Management System",
    ],
    technologies: ["AWS", "Node.js", "Express.js", "MySQL"],
    github: "https://github.com/Purushotham-BJ/NIE-Nexus",
    category: "Cloud",
    featured: true,
  },
  {
    id: "fitness-planner",
    title: "AI-Powered Personalized Health & Fitness Planner",
    description:
      "Built a full-stack MERN application delivering personalized workout and diet recommendations based on BMI and health conditions. Designed interactive health analytics dashboards with Chart.js for comprehensive fitness tracking.",
    features: [
      "BMI Analysis & Health Scoring",
      "AI Workout Recommendations",
      "Diet Plan Generation",
      "Interactive Analytics Dashboard",
      "JWT Security & RBAC",
      "Modular Backend Architecture",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Chart.js"],
    category: "Full-Stack",
    featured: true,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "leetcode",
    title: "150+ LeetCode Problems Solved",
    description:
      "Consistently solving algorithmic challenges focused on Data Structures, Algorithms, and system-level problem solving.",
    date: "2024",
    icon: "Code2",
    type: "technical",
  },
  {
    id: "vp-ccr",
    title: "Vice President, Council of Class Representatives",
    description:
      "Elected as VP of CCR for the CSE Department at NIE, leading student governance and academic initiatives.",
    date: "2025",
    icon: "Crown",
    type: "leadership",
  },
  {
    id: "ideathon",
    title: "Led Ideathon 2026",
    description:
      "Spearheaded the organization and execution of Ideathon 2026, a department-level innovation and idea pitching event.",
    date: "2026",
    icon: "Lightbulb",
    type: "event",
  },
  {
    id: "code-run",
    title: "Organized Code Run Code Fun 2026",
    description:
      "Co-organized Code Run Code Fun 2026, a programming and tech fun event engaging 100+ CSE students.",
    date: "2026",
    icon: "Terminal",
    type: "event",
  },
  {
    id: "onyx",
    title: "Creative Core Member, ONYX E-Cell",
    description:
      "Active creative core member of ONYX E-Cell at NIE, managing event analytics, participant tracking, and promotional campaigns.",
    date: "Sep 2025 – Present",
    icon: "Zap",
    type: "leadership",
  },
];

export const LEADERSHIP: Experience[] = [
  {
    id: "vp",
    title: "Vice President",
    organization: "Council of Class Representatives (CCR), CSE Dept., NIE",
    duration: "2025 – Present",
    description: [
      "Led student governance and academic coordination for the CSE department",
      "Organized and executed Ideathon 2026 and Code Run Code Fun 2026 events",
      "Bridged communication between students and faculty leadership",
      "Drove innovation initiatives and inter-department collaborations",
    ],
    type: "leadership",
  },
  {
    id: "onyx-member",
    title: "Creative Core Member",
    organization: "ONYX E-Cell, NIE",
    duration: "Sep 2025 – Present",
    description: [
      "Managed event analytics and participant tracking for entrepreneurship events",
      "Created and executed marketing campaigns for campus events",
      "Handled promotional content creation and distribution",
      "Contributed to building an entrepreneurial culture on campus",
    ],
    type: "volunteer",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "aws-clf",
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "in-progress",
  },
  {
    id: "aws-saa",
    name: "AWS Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    status: "planned",
  },
  {
    id: "cisco-ccna",
    name: "Cisco Certified Network Associate (CCNA)",
    issuer: "Cisco",
    status: "planned",
  },
  {
    id: "cka",
    name: "Certified Kubernetes Administrator (CKA)",
    issuer: "CNCF",
    status: "planned",
  },
];

export const LEARNING_ROADMAP = [
  { name: "Linux & Shell Scripting", progress: 65, color: "#FCC624" },
  { name: "Computer Networks", progress: 70, color: "#06B6D4" },
  { name: "Operating Systems", progress: 60, color: "#8B5CF6" },
  { name: "AWS Services", progress: 55, color: "#FF9900" },
  { name: "Kubernetes Advanced", progress: 45, color: "#326CE5" },
  { name: "System Design", progress: 50, color: "#3B82F6" },
];

export const CAREER_ROADMAP = [
  { role: "Software Engineer Intern", status: "current", year: "2026-27" },
  { role: "Backend Engineer", status: "next", year: "2027" },
  { role: "Cloud Engineer", status: "future", year: "2028" },
  { role: "DevOps Engineer", status: "future", year: "2029" },
  { role: "Solutions Architect", status: "vision", year: "2031+" },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "docker-k8s",
    title: "Docker to Kubernetes: A Practical Migration Guide",
    excerpt:
      "How I containerized a distributed logging system and orchestrated it with Kubernetes for high availability.",
    category: "DevOps",
    readTime: "8 min",
    comingSoon: true,
  },
  {
    id: "aws-architecture",
    title: "Architecting Secure AWS Applications with IAM & EC2",
    excerpt:
      "Deep dive into AWS security best practices learned while building NIE Nexus — a real-world academic platform.",
    category: "Cloud",
    readTime: "6 min",
    comingSoon: true,
  },
  {
    id: "system-design-101",
    title: "System Design for Students: Start Here",
    excerpt:
      "A beginner's roadmap to thinking in distributed systems — from CAP theorem to real-world architectures.",
    category: "System Design",
    readTime: "10 min",
    comingSoon: true,
  },
  {
    id: "ci-cd-jenkins",
    title: "Building CI/CD Pipelines with Jenkins from Scratch",
    excerpt:
      "Step-by-step guide to automating your build, test, and deploy workflow with Jenkins — no fluff.",
    category: "DevOps",
    readTime: "7 min",
    comingSoon: true,
  },
];

export const CLOUD_STACK = [
  "AWS",
  "Docker",
  "Kubernetes",
  "Microservices",
  "CI/CD",
  "Monitoring",
];

export const FLOATING_ICONS = [
  { icon: "☁️", label: "Cloud" },
  { icon: "🐳", label: "Docker" },
  { icon: "⚙️", label: "Kubernetes" },
  { icon: "🚀", label: "CI/CD" },
  { icon: "📊", label: "Monitoring" },
  { icon: "🔒", label: "Security" },
];
