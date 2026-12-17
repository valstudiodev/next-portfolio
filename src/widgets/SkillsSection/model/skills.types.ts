
export interface Skill {
  id: string;
  label: string;
  percentage: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillIconName;
  color: string;
  shadow: string;
  skills: Skill[]
}

export type SkillIconName =
  | 'code'
  | 'layers'
  | 'database'
  | 'wrench';

