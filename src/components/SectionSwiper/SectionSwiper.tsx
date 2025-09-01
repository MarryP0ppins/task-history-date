import { FC } from 'react';

import { classname } from '@/utils';
import RightArrow from '@/assets/RightArrow.svg';

import classes from './styles.module.scss';

const CnSectionSwiper = classname(classes, 'section-swiper');

type SectionSwiperProps = {
  currentSection: number;
  totalSections: number;
  onChangeCallback: (section: number) => void;
};

export const SectionSwiper: FC<SectionSwiperProps> = ({
  currentSection,
  totalSections,
  onChangeCallback,
}) => {
  return (
    <div className={CnSectionSwiper()}>
      <div
        className={CnSectionSwiper('counter')}
      >{`${String(currentSection + 1).padStart(2, '0')} / ${String(totalSections).padStart(2, '0')}`}</div>
      <div className={CnSectionSwiper('buttons')}>
        <div
          className={CnSectionSwiper('button', {
            disable: currentSection === 0,
          })}
          onClick={() => onChangeCallback(Math.max(0, currentSection - 1))}
        >
          <RightArrow
            className={CnSectionSwiper('button-icon')}
            style={{ transform: 'rotate(180deg)' }}
          />
        </div>
        <div
          className={CnSectionSwiper('button', {
            disable: currentSection === totalSections - 1,
          })}
          onClick={() =>
            onChangeCallback(Math.min(totalSections - 1, currentSection + 1))
          }
        >
          <RightArrow className={CnSectionSwiper('button-icon')} />
        </div>
      </div>
    </div>
  );
};
