import { useId } from 'react';
import styles from './LogoAnimated.module.scss';

interface LogoProps {
  className?: string;
  name?: string;
  size?: number;
  profession?: string;
}

function Logo({
  className = '',
  size = 300,
  name = 'VALENTYN TKACHENKO',
  profession = 'FRONT-END DEVELOPER',
}: LogoProps): React.JSX.Element {
  const id = useId()

  const pathId = `circle-path-${id}`;
  const titleId = `logo-title-${id}`;

  const classes = [
    styles.logo,
    className,
  ].filter(Boolean).join(' ');

  return (
    <svg
      className={classes}
      width={size}
      height={size}
      viewBox="0 0 300 300"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby={titleId}
    >
      <desc id={titleId}>
        {name} - {profession}
      </desc>

      <defs>
        <path
          id={pathId}
          d="
            M150 150
            m-110 0
            a110 110 0 1 1 220 0
            a110 110 0 1 1 -220 0
          "
        />
      </defs>

      <g className={styles.logo__rotating}>
        <text
          className={styles.logo__text}
          fill="currentColor"
        >
          <textPath
            href={`#${pathId}`}
            startOffset="0%"
          >
            {`${name} • ${profession} • `}
          </textPath>
        </text>
      </g>

      <text
        className={styles.logo__initials}
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        VT
      </text>
    </svg>
  );
}

export default Logo;