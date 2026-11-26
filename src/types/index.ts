export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  category: 'Full-Stack' | 'Frontend' | 'Database / API';
  stats?: { label: string; value: string }[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    icon: string;
    isPrimary?: boolean;
  }[];
}

export interface TimelineItem {
  id: string;
  year: string;
  period: string;
  title: string;
  institution: string;
  location: string;
  type: 'education' | 'experience' | 'milestone';
  description: string;
  highlights: string[];
}
