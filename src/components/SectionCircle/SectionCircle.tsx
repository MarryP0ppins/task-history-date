import { FC, useCallback, useEffect, useState } from 'react';

import { classname } from '@/utils';
import { SectionType } from '@/types';

import classes from './styles.module.scss';

const CnCirclePoints = classname(classes, 'circle-points');

const TARGET_ANGLE = 315;

type CirclePointsProps = {
  sections: SectionType[];
  currentSectionIndex: number;
  onChangeCallback: (section: number) => void;
};
export const CirclePoints: FC<CirclePointsProps> = ({
  sections,
  currentSectionIndex,
  onChangeCallback,
}) => {
  const [rotation, setRotation] = useState(0);

  const angleStepDeg = 360 / sections.length;

  const handleClick = useCallback(
    (index: number): (() => void) =>
      (): void =>
        onChangeCallback(index),
    [onChangeCallback]
  );

  useEffect(() => {
    setRotation(prev => prev - (currentSectionIndex * angleStepDeg + rotation));
  }, [angleStepDeg, currentSectionIndex, rotation]);

  return (
    <div className={CnCirclePoints()}>
      <div
        className={CnCirclePoints('container')}
        style={{
          transform: `rotate(${rotation}deg)`,
        }}
      >
        {sections.map(({ title }, index) => {
          const angleDeg = TARGET_ANGLE + index * angleStepDeg;
          const transform = `translate(-50%, -50%) rotate(${angleDeg}deg) translate(var(--circle-radius), 0) rotate(-${angleDeg}deg)`;
          return (
            <div
              key={index}
              className={CnCirclePoints('point', {
                selected: currentSectionIndex === index,
              })}
              style={{ transform }}
              onClick={handleClick(index)}
            >
              <div
                className={CnCirclePoints('label-container')}
                style={{
                  transform: `rotate(${-1 * rotation}deg)`,
                }}
              >
                <span>{index + 1}</span>
                <span className={CnCirclePoints('text')}>{title}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
