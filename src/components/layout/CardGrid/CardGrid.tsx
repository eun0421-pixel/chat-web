import { Children, type ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './CardGrid.module.css';

type CardGridProps = {
  children: ReactNode;
  'aria-label'?: string;
  className?: string;
};

/**
 * 카드 4열 그리드 (180×112 카드, gap 12) — Figma 13:550, 20:508
 * Desktop 4열 / Tablet·Mobile 2열 (docs/rules/03-layout-responsive.md)
 */
export function CardGrid({ children, className, ...aria }: CardGridProps) {
  return (
    <ul className={cx(styles.grid, className)} aria-label={aria['aria-label']}>
      {Children.map(children, (child) => (
        <li className={styles.item}>{child}</li>
      ))}
    </ul>
  );
}
