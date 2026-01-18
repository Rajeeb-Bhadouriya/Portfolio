import { LucideIcon } from 'lucide-react';

export interface Skill {
  name: string;
  category: 'Language' | 'Core' | 'Web' | 'Tools';
  level: number; // 0-100
  icon?: LucideIcon;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  link?: string;
  github?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  description?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}