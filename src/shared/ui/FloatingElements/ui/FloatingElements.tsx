import FloatingElement from "../FloatingElement/FloatingElement";
import { FloatingElementData } from "../model/floatingElements.types";
import styles from "./FloatingElements.module.scss";

interface FloatingElementProps {
  elements: FloatingElementData[];
  className?: string;
}

function FloatingElements({
  elements,
  className = ''
}: FloatingElementProps) {

  const classes = [
    styles.floatingElements,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={classes}
      aria-hidden="true"
    >
      {elements.map((element) => (
        <FloatingElement
          key={element.id}
          element={element}
        />
      ))}
    </div>
  );
}

export default FloatingElements;