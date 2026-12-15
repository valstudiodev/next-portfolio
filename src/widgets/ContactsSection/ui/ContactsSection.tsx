'use client'

import { Section } from "@/shared/ui/Section";
import styles from "./ContactsSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { Mail } from "lucide-react";
import HeroBackground from "@/widgets/HeroSection/HeroBackground/HeroBackground";
import ContactForm from "@/features/contact-form/ui/ContactForm";
import ContactsFormWrapper from "../ContactsFormWrapper/ContactsFormWrapper";
import { useTranslations } from "next-intl";

interface ContactsSectionProps {
  className?: string;
}

function ContactsSection({
  className = ''
}: ContactsSectionProps) {

  const t = useTranslations('ContactsSection')

  const classes = [
    styles.contactsSection,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Section
      id="contacts"
      className={classes}
      data-stacking-section
      data-stacking-content-sized
    >
      <HeroBackground />
      <Container
        data-stacking-content
        className={styles.contactsSection__container}>
        <SectionHeading
          label={t('label')}
          title={t('title')}
          titleLabel={t('titleLabel')}
          section='contacts'
          description={t('description')}
          labelIcon={<Mail size={18} />}
        />

        <ContactsFormWrapper />

      </Container>
    </Section>
  );
}

export default ContactsSection;