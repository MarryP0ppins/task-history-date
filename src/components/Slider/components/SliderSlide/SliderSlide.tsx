import React from 'react';
import { useSwiper, useSwiperSlide } from 'swiper/react';

import { classname } from '@/utils';

import classes from './styles.module.scss';

const CnSliderSlide = classname(classes, 'slider-slide');

type SliderSlideType = {
  index: number;
  year: number;
  text: string;
};
export const SliderSlide: React.FC<SliderSlideType> = ({
  year,
  text,
  index,
}) => {
  const { isActive } = useSwiperSlide();
  const swiper = useSwiper();
  return (
    <div
      className={CnSliderSlide({ isNotActive: !isActive })}
      onClick={() => swiper.slideTo(index)}
    >
      <h2 className={CnSliderSlide('title')}>{year}</h2>
      <p className={CnSliderSlide('text')}>{text}</p>
    </div>
  );
};
