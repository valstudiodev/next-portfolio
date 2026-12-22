import type { SkillCategory } from './skills.types';
import {
  Code2,
  Layers,
  Database,
  Wrench,
} from "lucide-react";

export const skillsData: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code',
    color: '#A78BFA',
    shadow: '0 0 12px rgba(167,139,250,.45), 0 0 28px rgba(167,139,250,.2)',
    skills: [
      { id: 'typescript', label: 'TypeScript', percentage: 85 },
      { id: 'javascript', label: 'JavaScript', percentage: 90 },
      { id: 'html', label: 'HTML', percentage: 95 },
      { id: 'css', label: 'CSS', percentage: 90 },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    icon: 'wrench',
    color: '#FBBF24',
    shadow: '0 0 12px rgba(251,191,36,.45), 0 0 28px rgba(251,191,36,.2)',
    skills: [
      { id: 'git', label: 'Git', percentage: 85 },
      { id: 'github', label: 'GitHub', percentage: 85 },
      { id: 'figma', label: 'Figma', percentage: 65 },
      { id: 'vite', label: 'Vite', percentage: 80 },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    icon: 'layers',
    color: '#38BDF8',
    shadow: '0 0 12px rgba(56,189,248,.45), 0 0 28px rgba(56,189,248,.2)',
    skills: [
      { id: 'react', label: 'React', percentage: 85 },
      { id: 'nextjs', label: 'Next.js', percentage: 80 },
      // { id: 'redux', label: 'Redux Toolkit', percentage: 75 },
      { id: 'tailwind', label: 'Tailwind', percentage: 70 }
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    color: '#34D399',
    shadow: '0 0 12px rgba(52,211,153,.45), 0 0 28px rgba(52,211,153,.2)',
    skills: [
      { id: 'firebase', label: 'Firebase', percentage: 75 },
      { id: 'firestore', label: 'Firestore', percentage: 70 },
      { id: 'sql', label: 'SQL', percentage: 40 },
    ],
  },
];