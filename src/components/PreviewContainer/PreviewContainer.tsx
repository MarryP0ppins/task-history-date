import { FC, useCallback, useState } from 'react';

import { classname } from '@/utils';
import {
  Slider,
  PreviewTitle,
  SectionSwiper,
  YearsTitle,
  CirclePoints,
} from '@/components';
import { SectionType } from '@/types';

import SECTIONS from './constants';
import classes from './styles.module.scss';

const CnPreviewContainer = classname(classes, 'preview-container');

export const PreviewContainer: FC = () => {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentSection, setCurrentSection] = useState<SectionType | undefined>(
    SECTIONS.at(0)
  );
  const handleSectionChange = useCallback((index: number) => {
    setCurrentSectionIndex(index);
    setCurrentSection(SECTIONS.at(index % SECTIONS.length));
  }, []);

  if (!currentSection) {
    return null;
  }

  return (
    <div className={CnPreviewContainer()}>
      <CirclePoints
        sections={SECTIONS}
        currentSectionIndex={currentSectionIndex}
        onChangeCallback={handleSectionChange}
      />
      <PreviewTitle />
      <YearsTitle section={currentSection} />
      <SectionSwiper
        currentSection={currentSectionIndex}
        totalSections={SECTIONS.length}
        onChangeCallback={handleSectionChange}
      />
      <Slider section={currentSection} />
    </div>
  );
};
