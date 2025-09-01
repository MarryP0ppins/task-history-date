import { FC, useMemo } from 'react';

import { classname } from '@/utils';
import { SectionType } from '@/types';
import { useNumberAnimation } from '@/hooks';

import classes from './styles.module.scss';

const CnYearsTitle = classname(classes, 'years-title');

type YearsTitleProps = { section: SectionType };

export const YearsTitle: FC<YearsTitleProps> = ({ section }) => {
  const startYear = useMemo(
    () =>
      section.events.reduce(
        (prev, curr) => Math.min(prev, curr.year),
        Infinity
      ) ?? 0,
    [section.events]
  );

  const endYear = useMemo(
    () =>
      section.events.reduce(
        (prev, curr) => Math.max(prev, curr.year),
        -Infinity
      ) ?? 0,
    [section.events]
  );

  const currentStartYear = useNumberAnimation(startYear);
  const currentEndYear = useNumberAnimation(endYear);

  return (
    <div className={CnYearsTitle()}>
      <span className={CnYearsTitle({ year: 'start' })}>
        {currentStartYear}&nbsp;
      </span>

      <span className={CnYearsTitle({ year: 'end' })}>
        &nbsp;{currentEndYear}
      </span>
    </div>
  );
};
