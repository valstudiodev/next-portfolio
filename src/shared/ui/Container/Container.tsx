import styles from "./Container.module.scss";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}


export function Container({
  className = '',
  children,
  ...props
}: ContainerProps): React.JSX.Element {
  return (
    <div
      {...props}
      className={[styles.container, className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}