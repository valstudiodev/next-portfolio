import './heroBackground.scss'

interface HeroBackgroundProps {
  className?: string;
}

function HeroBackground({
  className = ''
}: HeroBackgroundProps) {

  const heroBackground = 'hero-background'

  return (
    <div className={`${heroBackground} ${className}`} aria-hidden="true">
      <div className={`${heroBackground}__orbs`}>
        <div className={`${heroBackground}__orb ${heroBackground}__orb--teal`} />
        <div className={`${heroBackground}__orb ${heroBackground}__orb--green`} />
        <div className={`${heroBackground}__orb ${heroBackground}__orb--lime`} />
      </div>

      <div className={`${heroBackground}__center-glow`}></div>
      <div className={`${heroBackground}__grid`} />
      <div className={`${heroBackground}__overlay`} />
    </div>
  );
}

export default HeroBackground;



