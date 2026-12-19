import { ProjectCardData } from "../model/project-card.type";

export const projects: ProjectCardData[] = [
  {
    id: 'ecobazar',
    title: 'Ecobazar',
    description: 'Personal portfolio website with scroll-based animations.',
    image: {
      src: '/images/projects/ecobazar.png',
      alt: 'Developer portfolio website preview',
    },
    links: {
      demo: 'https://valstudiodev.github.io/multi-ecobazar/',
      code: 'https://github.com/valstudiodev/multi-ecobazar',
    },
    category: 'multipage',
    stacks: ['HTML', 'SCSS', 'Java Script',],
  },
  {
    id: 'createx',
    title: 'Createx',
    description: 'Personal portfolio website with scroll-based animations.',
    image: {
      src: '/images/projects/createx.png',
      alt: 'Developer portfolio website preview',
    },
    links: {
      demo: 'https://valstudiodev.github.io/Createx/',
      code: 'https://github.com/valstudiodev/Createx',
    },
    category: 'multipage',
    stacks: ['React', 'TypeScript', 'SCSS', 'Tailwind'],
  },
  {
    id: 'mini-store',
    title: 'Mini-store',
    description: 'Personal portfolio website with scroll-based animations.',
    image: {
      src: '/images/projects/mini-store.png',
      alt: 'Developer portfolio website preview',
    },
    links: {
      demo: 'https://valstudiodev.github.io/mini-store/',
      code: 'https://github.com/valstudiodev/mini-store',
    },
    category: 'multipage',
    stacks: ['React', 'TypeScript', 'SCSS'],
  },
  {
    id: 'vine-rouge',
    title: 'Vine Rouge',
    description: 'Personal portfolio website with scroll-based animations.',
    image: {
      src: '/images/projects/vineRouge.png',
      alt: 'Developer portfolio website preview',
    },
    links: {
      demo: 'https://valstudiodev.github.io/vine-rouge/',
      code: 'https://github.com/valstudiodev/vine-rouge',
    },
    category: 'landing-page',
    stacks: ['HTML', 'SCSS', 'Java Script'],
  },
];