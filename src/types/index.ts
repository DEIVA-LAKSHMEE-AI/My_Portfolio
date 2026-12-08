export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  github?: string;
  demo?: string;
  future: string[];
  lessons: string[];
  tag: string;
  color: string;
}

export interface Skill {
  name: string;
  category: string;
  level: number;
}

export interface Badge {
  name: string;
  category: string;
  color: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: "education" | "work" | "project";
}
