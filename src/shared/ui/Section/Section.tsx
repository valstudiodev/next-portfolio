import styles from "./Section.module.scss";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

function Section({
  className = '',
  children
}: SectionProps) {
  return (
    <section className={[styles.section, className].filter(Boolean).join(' ')}>
      {children}
    </section>
  );
}

export default Section;