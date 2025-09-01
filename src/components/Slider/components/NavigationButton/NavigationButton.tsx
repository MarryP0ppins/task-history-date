import { FC, useCallback, useEffect, useState } from 'react';
import { useSwiper } from 'swiper/react';

import RightArrow from '@/assets/RightArrow.svg';
import { classname } from '@/utils';

import classes from './styles.module.scss';

const CnNavigationButton = classname(classes, 'navigation-button');

type NavigationButtonProps = {
  direction: 'next' | 'prev';
};
export const NavigationButton: FC<NavigationButtonProps> = ({ direction }) => {
  const swiper = useSwiper();
  const [, setIsHidden] = useState(
    direction === 'next' ? swiper?.isEnd : swiper?.isBeginning
  );

  useEffect(() => {
    const handleSlideChange = (): void => {
      setIsHidden(direction === 'next' ? swiper?.isEnd : swiper?.isBeginning);
    };

    swiper.on('slideChange', handleSlideChange);

    return (): void => {
      swiper.off('slideChange', handleSlideChange);
    };
  }, [direction, swiper]);

  const handleClick = useCallback((): void => {
    if (direction === 'next') {
      swiper.slideNext();
    } else {
      swiper.slidePrev();
    }
  }, [direction, swiper]);

  // if (isHidden) {
  //   return null;
  // }

  return (
    <div className={CnNavigationButton({ direction })} onClick={handleClick}>
      {direction === 'next' ? (
        <RightArrow />
      ) : (
        <RightArrow style={{ transform: 'rotate(180deg)' }} />
      )}
    </div>
  );
};
