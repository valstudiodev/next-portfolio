import { ProjectCardData } from "../model/project-card.type";

export const projects: ProjectCardData[] = [
  {
    id: 'project-01',
    title: 'Ecobazar',
    description: 'Personal portfolio website with scroll-based animations.',
    image: {
      src: '/images/projects/ecobazar.png',
      alt: 'Developer portfolio website preview',
    },
    links: {
      demo: 'https://example.com',
      code: 'https://github.com/example/portfolio',
    },
    category: 'landing-page',
    stacks: ['Next.js', 'TypeScript', 'SCSS'],
  },
  {
    id: 'project-02',
    title: 'Ecobazar',
    description: 'Personal portfolio website with scroll-based animations.',
    image: {
      src: '/images/projects/fekra.png',
      alt: 'Developer portfolio website preview',
    },
    links: {
      demo: 'https://example.com',
      code: 'https://github.com/example/portfolio',
    },
    category: 'multipage',
    stacks: ['Next.js', 'TypeScript', 'SCSS'],
  },
  {
    id: 'project-03',
    title: 'Ecobazar',
    description: 'Personal portfolio website with scroll-based animations.',
    image: {
      src: '/images/projects/taste-eat.webp',
      alt: 'Developer portfolio website preview',
    },
    links: {
      demo: 'https://example.com',
      code: 'https://github.com/example/portfolio',
    },
    category: 'single-page',
    stacks: ['Next.js', 'TypeScript', 'SCSS'],
  },
  {
    id: 'project-04',
    title: 'Ecobazar',
    description: 'Personal portfolio website with scroll-based animations.',
    image: {
      src: '/images/projects/vineRouge.png',
      alt: 'Developer portfolio website preview',
    },
    links: {
      demo: 'https://example.com',
      code: 'https://github.com/example/portfolio',
    },
    category: 'all',
    stacks: ['Next.js', 'TypeScript', 'SCSS'],
  },
];