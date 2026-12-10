
import { getTranslations } from 'next-intl/server';
import { LogoAnimated } from '@/shared/ui/LogoAnimated';
import HeroBackground from '@/widgets/HeroSection/HeroBackground/HeroBackground';
import { HeroSection } from '@/widgets/HeroSection';
import { ProjectsSection } from '@/widgets/ProjectsSection';
import { SkillsSection } from '@/widgets/SkillsSection';
import { AboutSection } from '@/widgets/AboutSection';
import { ContactsSection } from '@/widgets/ContactsSection';
import './homePage.scss';
import StackingWrapper from '@/widgets/StackingWrapper/ui/StackingWrapper';
import TestPage from '@/Tests/TestPage';

interface HomePageProps {
  className?: string
}

export function HomePage({
  className = ''
}: HomePageProps) {
  const homePage = 'home-page'

  const t = getTranslations('HomePage');

  return (
    <div
      data-stacking
      className={`${homePage} ${className}`}>
      <HeroBackground />
      <LogoAnimated />

      {/* <StackingWrapper className={`${homePage}__wrapper`}>
       
      </StackingWrapper> */}
      <HeroSection className={`${homePage}__hero`} />
      <ProjectsSection className={`${homePage}__projects`} />
      <SkillsSection className={`${homePage}__skills`} />
      <AboutSection className={`${homePage}__about`} />
      <ContactsSection className={`${homePage}__contacts`} />

      {/* <TestPage /> */}
    </div>
  );
}

