export interface Project {
  id: string;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  github?: string;
  live?: string;
  category: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
  icon?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: string;
  type: "academic" | "leadership" | "technical" | "event";
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  link?: string;
  status: "active" | "in-progress" | "planned";
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  duration: string;
  description: string[];
  type: "leadership" | "internship" | "volunteer";
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  comingSoon?: boolean;
}
