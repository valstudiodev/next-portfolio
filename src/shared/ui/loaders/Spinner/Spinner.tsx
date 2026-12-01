import type { HTMLAttributes } from 'react';

import styles from './Spinner.module.scss';

export type SpinnerSize = 'small' | 'medium' | 'large';

export interface SpinnerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  size?: SpinnerSize;
  overlay?: boolean;
  label?: string;
}

export function Spinner({
  size = 'medium',
  overlay = false,
  label = 'Loading...',
  className = '',
  ...props
}: SpinnerProps): React.JSX.Element {
  const spinnerClassName = [
    styles.spinner,
    styles[`spinner--${size}`],
    overlay ? styles['spinner--overlay'] : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      {...props}
      className={spinnerClassName}
      role="status"
      aria-label={label}
      aria-live="polite"
    >
      <span className={styles.spinner__circle} aria-hidden="true" />
      <span className={styles.spinner__label}>{label}</span>
    </div>
  );
}