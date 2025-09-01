import { FC } from 'react';

import { classname } from '@/utils';

import classes from './styles.module.scss';

const CnPreviewTitle = classname(classes, 'preview-title');

export const PreviewTitle: FC = () => {
  return (
    <h1 className={CnPreviewTitle()}>
      Исторические
      <br />
      даты
    </h1>
  );
};
