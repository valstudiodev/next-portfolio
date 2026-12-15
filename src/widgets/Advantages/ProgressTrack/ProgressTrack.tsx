import styles from "./ProgressTrack.module.scss";

interface ProgressTrackProps {
  className?: string;
}

export function ProgressTrack({
  className = ''
}: ProgressTrackProps) {

  const classes = [
    styles.progressTrack,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} aria-hidden="true">
      <div className={styles.progressTrack__line} />
      <div className={styles.progressTrack__progress} />
    </div>
  );
}