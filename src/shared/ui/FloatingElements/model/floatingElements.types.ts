export type FloatingAnimation = 'float' | 'rotate' | 'scale'

export interface FloatingElementData {
  id: string;
  src: string;
  alt: string;
  position: {
    x: number,
    y: number
  };

  size: number;
  color?: string;

  flight: {
    startX: number;
    duration: number;
    delay: number;
    path: {
      x1: number;
      x2: number;
      x3: number;
      x4: number;
    };
  };

  animation: {
    type: FloatingAnimation;
    duration: number;
    delay: number;
    moveX: number;
    moveY: number;
    rotation: number;
  }
}

