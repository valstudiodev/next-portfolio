import { ProjectCategory } from "@/widgets/ProjectsSection/model/projects.types";

export interface ProjectCardData {
  id: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  links: {
    demo: string,
    code: string
  };
  category: ProjectCategory;
  stacks: readonly string[]
}
