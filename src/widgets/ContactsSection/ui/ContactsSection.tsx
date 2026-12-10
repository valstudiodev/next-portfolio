'use client'

import { Section } from "@/shared/ui/Section";
import styles from "./ContactsSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { Mail } from "lucide-react";

interface ContactsSectionProps {
  className?: string;
}

function ContactsSection({
  className = ''
}: ContactsSectionProps) {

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
    >

      <Container
        data-stacking-content
        className={styles.contactsSection__container}>
        <SectionHeading
          label="get in touch"
          title="let's"
          titleLabel="connect"
          labelIcon={<Mail size={18} />}
        />

      </Container>
    </Section>
  );
}

export default ContactsSection;