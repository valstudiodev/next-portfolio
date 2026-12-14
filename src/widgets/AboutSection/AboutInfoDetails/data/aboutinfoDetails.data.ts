import { AboutInfoDetailsData } from "../model/aboutInfoDetails.types";


export const aboutInfoDetailsData: AboutInfoDetailsData = {
  logo: 'VT',
  heading: {
    name: 'Valentyn Tkachенко',
    description: 'Building modern digital experiences.',
  },
  profession: 'Web Developer',
  location: {
    country: 'Canada',
    city: 'Sackville',
  },
  strengths: [
    {
      id: 'ai-integration',
      label: 'AI Integration',
    },
    {
      id: 'project-management',
      label: 'Project Management',
    },
    {
      id: 'ui-ux-design',
      label: 'UI/UX Design',
    },
  ],
  stacks: [
    { id: 'react', name: 'React', icon: '/icons/about/react.svg' },
    { id: 'nextjs', name: 'Next.js', icon: '/icons/about/nodejs.svg' },
    { id: 'typescript', name: 'TypeScript', icon: 'TS' },
    { id: 'javascript', name: 'JavaScript', icon: '/icons/about/js.svg' },
    { id: 'sass', name: 'Sass', icon: '/icons/about/sass.svg' },
    { id: 'git', name: 'Git', icon: 'Git' },
  ],
}