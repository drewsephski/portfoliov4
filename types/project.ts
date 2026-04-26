export interface Project {
  id: string;
  title: string;
  category: "SaaS" | "AI" | "Design" | "Open Source" | "E-Commerce" | "Productivity" | "Community" | "Security" | "Communication" | "Sports" | "Lifestyle" | "Social" | "Entertainment" | "Gaming" | "Business" | "Real Estate";
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  size: "small" | "medium" | "large";
  metrics?: {
    label: string;
    value: string;
  }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  type: "work" | "project" | "speaking" | "milestone";
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  technologies: string[];
}
