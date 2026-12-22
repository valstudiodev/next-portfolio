import { AboutInfoDetailsData } from "../model/aboutInfoDetails.types";


export const aboutInfoDetailsData: AboutInfoDetailsData = {
  logo: 'VT',
  heading: {
    name: 'heading.name',
    description: 'heading.description',
  },
  profession: 'profession',
  location: {
    country: 'location.country',
    city: 'location.city',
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
    { id: 'react', name: 'React', icon: '/icons/skills/React.svg' },
    { id: 'nextjs', name: 'Next.js', icon: '/icons/skills/nextjs-light.svg' },
    { id: 'typescript', name: 'TypeScript', icon: '/icons/skills/TypeScript.svg' },
    { id: 'javascript', name: 'JavaScript', icon: '/icons/skills/JavaScript.svg' },
    { id: 'sass', name: 'Sass', icon: '/icons/skills/Sass01.svg' },
    { id: 'git', name: 'Git', icon: '/icons/skills/Git.svg' },
  ],
}