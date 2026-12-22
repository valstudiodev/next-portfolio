import { CSSProperties } from "react";
import { FloatingElementData } from "../model/floatingElements.types";
import styles from "./FloatingElement.module.scss"
import Image from "next/image";

interface FloatingElementProps {
  element: FloatingElementData;
}

type FloatingElementStyles = CSSProperties & {
  '--size': string;
  '--start-x': string;
  '--flight-duration': string;
  '--flight-delay': string;
  '--path-x1': string;
  '--path-x2': string;
  '--path-x3': string;
  '--path-x4': string;

  '--duration': string;
  '--delay': string;
  '--move-x': string;
  '--move-y': string;
  '--rotation': string;
  '--icon-color'?: string;
};

function FloatingElement({
  element
}: FloatingElementProps) {

  const { size, animation } = element;

  const style: FloatingElementStyles = {
    '--size': `${element.size}px`,
    '--start-x': `${element.flight.startX}%`,
    '--flight-duration': `${element.flight.duration}s`,
    '--flight-delay': `${element.flight.delay}s`,

    '--path-x1': `${element.flight.path.x1}px`,
    '--path-x2': `${element.flight.path.x2}px`,
    '--path-x3': `${element.flight.path.x3}px`,
    '--path-x4': `${element.flight.path.x4}px`,

    '--duration': `${animation.duration}s`,
    '--delay': `${animation.delay}s`,
    '--move-x': `${animation.moveX}px`,
    '--move-y': `${animation.moveY}px`,
    '--rotation': `${animation.rotation}deg`,
  };

  return (
    <div
      className={styles.floatingElement}
      style={style}
    >
      <div className={styles.floatingElement__flight}>
        <div
          className={styles.floatingElement__motion}
          data-animation={animation.type}
        >
          <Image
            src={element.src}
            alt={element.alt}
            width={size}
            height={size}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}

export default FloatingElement;