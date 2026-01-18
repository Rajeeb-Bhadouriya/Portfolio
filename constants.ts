import { Code2, Database, Globe, Layers, Server, Terminal, Github, Linkedin, Mail, Twitter, Coffee, Instagram } from 'lucide-react';
import { EducationItem, Project, Skill, SocialLink } from './types';

export const PROFILE = {
  name: "Rajeeb Singh Bhadouriya",
  role: "Software Engineer & Frontend Developer",
  tagline: "Building digital experiences with code and creativity.",
  about: "I am a passionate Computer Science student from Sharda University with a strong foundation in Java, Data Structures, and Algorithms. I specialize in building modern frontend applications and have a keen interest in solving complex problems through clean, efficient code.",
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Sharda University",
    year: "2023 - 2027", 
    description: "Focused on core computer science fundamentals, software engineering, and web technologies. Active member of the coding club."
  },
  {
    degree: "Higher Secondary Education",
    institution: "Narayana School", 
    year: "2020 - 2022",
    description: "Specialized in Science with Mathematics."
  }
];

export const SKILLS: Skill[] = [
  { name: "Java", category: "Language", level: 90, icon: Coffee },
  { name: "Data Structures & Algo", category: "Core", level: 45, icon: Layers },
  { name: "C Programming", category: "Language", level: 80, icon: Terminal },
  { name: "Collection Framework", category: "Core", level: 88, icon: Database },
  { name: "Frontend Development", category: "Web", level: 75, icon: Globe },
  { name: "React", category: "Web", level: 70, icon: Code2 },
  { name: "HTML/CSS", category: "Web", level: 85, icon: Globe },
  { name: "Git/GitHub", category: "Tools", level: 75, icon: Server },
];

export const PROJECTS: Project[] = [
  {
    title: "Study Website",
    description: "A comprehensive academic resource hub designed to help students access study materials, notes, and previous year question papers. Features a clean UI and categorized content for easy navigation.",
    technologies: ["React", "CSS", "JavaScript", "Firebase"],
    imageUrl: "https://picsum.photos/800/600?random=1",
    link: "#",
    github: "https://github.com/Rajeeb-Bhadouriya"
  },
  {
    title: "Algorithm Visualizer",
    description: "An interactive web application visualizing various sorting and pathfinding algorithms to help understand their mechanics visually.",
    technologies: ["Java", "Swing", "AWT"], 
    imageUrl: "https://picsum.photos/800/600?random=2",
    github: "https://github.com/Rajeeb-Bhadouriya"
  },
  {
    title: "Task Management System",
    description: "A console-based task manager demonstrating proficiency in Java Collections Framework and file handling.",
    technologies: ["Java", "File I/O", "Collections"],
    imageUrl: "https://picsum.photos/800/600?random=3",
    github: "https://github.com/Rajeeb-Bhadouriya"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com/Rajeeb-Bhadouriya", icon: Github },
  { platform: "LinkedIn", url: "https://linkedin.com", icon: Linkedin },
  { platform: "Email", url: "mailto:bhadauriarajeebsingh@gmail.com", icon: Mail },
  { platform: "Instagram", url: "https://instagram.com/Rajeeb_here", icon: Instagram },
  { platform: "Twitter", url: "https://twitter.com", icon: Twitter },
];