import './styles.scss';

function StickyTextSection() {
  const stickyTextSection = 'sticky-text-section'
  return (
    <section className={stickyTextSection}>
      <div className={`${stickyTextSection}__sticky`}>
        <h1 className={`${stickyTextSection}__title`}>Sticky text section</h1>
        <p className={`${stickyTextSection}__text`}>
          <span className={`${stickyTextSection}__line`}>First line of text.</span>
          <span className={`${stickyTextSection}__line`}>Second line of text.</span>
          <span className={`${stickyTextSection}__line`}>Third line of text.</span>
          <span className={`${stickyTextSection}__line`}>Fourth line of text.</span>
        </p>
      </div>
    </section>

  );
}

export default StickyTextSection;