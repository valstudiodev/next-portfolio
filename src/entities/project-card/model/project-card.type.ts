import { ProjectCategory } from "@/widgets/ProjectsSection/model/projects.types";

type ProjectTranslationKey =
  | 'ecobazar.description'
  | 'createx.description'
  | 'miniStore.description'
  | 'vineRouge.description'
  | 'blossomia.description'
  | 'fekra.description'
  | 'tasteEat.description';

interface ProjectStack {
  name: string;
  icon?: string;
}

export interface ProjectCardData {
  id: string;
  title: string;
  description: ProjectTranslationKey;
  image: {
    src: string;
    alt: string;
  };
  links: {
    demo: string,
    code: string,
  };
  category: ProjectCategory;
  stacks: ProjectStack[];
}
