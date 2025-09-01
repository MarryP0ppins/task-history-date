import 'swiper/scss';
import 'swiper/scss/navigation';
import 'swiper/scss/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { FC } from 'react';

import { classname } from '@/utils';
import { SectionType } from '@/types';

import { NavigationButton, SliderSlide } from './components';
import classes from './styles.module.scss';

const CnSlider = classname(classes, 'slider');

type SliderType = {
  section: SectionType;
};

export const Slider: FC<SliderType> = ({ section }) => {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      className={CnSlider()}
      slidesPerView="auto"
      pagination
    >
      {section.events.map((slide, index) => (
        <SwiperSlide key={index} className={CnSlider('slide')}>
          <SliderSlide index={index} year={slide.year} text={slide.text} />
        </SwiperSlide>
      ))}
      <NavigationButton direction="next" />
      <NavigationButton direction="prev" />
    </Swiper>
  );
};
