import { gsap } from 'gsap';
import { useState, useEffect, useRef } from 'react';

export const useNumberAnimation = (end: number): number => {
  const startNumber = useRef<number>(end);
  const [currentNumber, setCurrentNumber] = useState(startNumber.current);

  useEffect(() => {
    const start = startNumber.current;
    if (start === end) {
      setCurrentNumber(end);
      return;
    }

    gsap.to(
      { value: start },
      {
        value: end,
        duration: 0.4,
        ease: 'ease',
        onUpdate: function () {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
          const newValue = Math.round(this.targets().at(0).value);
          setCurrentNumber(newValue);
        },
        onComplete: () => {
          setCurrentNumber(end);
          startNumber.current = end;
        },
      }
    );

    return (): void => {
      gsap.killTweensOf({ value: start });
    };
  }, [end]);

  return currentNumber;
};
