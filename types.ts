
export interface Translatable {
  ar: string;
  en: string;
}

export interface Skill {
  id: string;
  name: Translatable;
  isCompleted: boolean;
}

export interface Project {
  id: string;
  name: Translatable;
  isCompleted: boolean;
}

export interface Week {
  id: string;
  title: Translatable;
  skills: Skill[];
  projects: Project[];
}

export interface Phase {
  id: string;
  title: Translatable;
  duration: Translatable;
  weeks: Week[];
}

export interface RoadmapData {
  phases: Phase[];
  bonusSkills: Skill[];
  portfolioRequirements: Skill[];
}
