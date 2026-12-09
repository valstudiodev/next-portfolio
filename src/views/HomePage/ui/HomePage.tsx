import { getTranslations } from 'next-intl/server';
import { LogoAnimated } from '@/shared/ui/LogoAnimated';
import HeroBackground from '@/widgets/HeroSection/HeroBackground/HeroBackground';
import { HeroSection } from '@/widgets/HeroSection';
import { ProjectsSection } from '@/widgets/ProjectsSection';
import { SkillsSection } from '@/widgets/SkillsSection';
import { AboutSection } from '@/widgets/AboutSection';
import { ContactsSection } from '@/widgets/ContactsSection';
import './homePage.scss';

interface HomePageProps {
  className?: string
}

export function HomePage({
  className = ''
}: HomePageProps) {
  const homePage = 'home-page'

  const t = getTranslations('HomePage');

  return (
    <div className={`${homePage} ${className}`}>
      <HeroBackground />
      <LogoAnimated />

      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <ContactsSection />
    </div>
  );
}

