import styles from "./Wrapper.module.scss";

interface WrapperProps {
  children: React.ReactNode;
  className?: string;
}

function Wrapper({
  className = '',
  children
}: WrapperProps) {
  return (
    <div className={[styles.wrapper, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export default Wrapper;