'use client'

import { SectionHeading } from "@/shared/ui/SectionHeading";
import AdvantagesList from "../AdvantagesList/AdvantagesList";
import { ProgressTrack } from "../ProgressTrack/ProgressTrack";
import { useTranslations } from "next-intl";
import { CodeXml } from "lucide-react";
import { Section } from "@/shared/ui/Section";
import { Container } from "@/shared/ui/Container";
import { HeroBackground } from "@/shared/ui/Background";
import useScrollAnimation from "@/shared/hooks/useScrollAnimation";
import { useRef } from "react";
import './advantages.scss';

interface AdvantagesProps {
  className?: string;
}

function Advantages({
  className = ''
}: AdvantagesProps) {
  const advantages = 'advantages'

  const t = useTranslations('AdvantagesSection')

  return (
    <Section
      aria-labelledby="advantages-title"
      id='advantages'
      className={`${advantages} ${className}`}
      data-stacking-section
      data-stacking-content-sized
      data-stacking-min-scale="1"
    >
      <HeroBackground />
      <Container
        data-stacking-content
        className={`${advantages}__container`}>

        <SectionHeading
          label={t('label')}
          title={t('title')}
          titleLabel={t('titleLabel')}
          labelIcon={<CodeXml size={18} />}
          className={`${advantages}__heading`}
          section='advantages'
        />

        <div className={`${`${advantages}__body`} `}>
          {/* <ProgressTrack /> */}

          <AdvantagesList />
        </div>
      </Container>
    </Section>
  );
}

export default Advantages;