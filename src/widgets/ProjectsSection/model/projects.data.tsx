import { ProjectsCategoryItem } from "./projects.types";
import { Wallpaper, Terminal, GlobePlus, CodeXml } from "lucide-react";

export const projectsData: ProjectsCategoryItem[] = [
  {
    id: 'all',
    label: 'All',
    icon: <Terminal size={18} />,
  },
  {
    id: 'landing-page',
    label: 'Landing Page',
    icon: <GlobePlus size={18} />,
  },
  {
    id: 'multipage',
    label: 'Multipage',
    icon: <Wallpaper size={18} />,
  },
  {
    id: 'single-page',
    label: 'Single Page',
    icon: <CodeXml size={18} />,
  }
]