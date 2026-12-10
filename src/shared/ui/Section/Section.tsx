import styles from "./Section.module.scss";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

function Section({
  className = '',
  children,
  id,
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      id={id}
      className={[styles.section, className].filter(Boolean).join(' ')}>
      {children}
    </section>
  );
}

export default Section;