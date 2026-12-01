import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './SectionHeader.module.css';

type SectionHeaderProps = {
  title: string;
  /** 오른쪽 액션 (예: 전체 보기 버튼) */
  action?: ReactNode;
  id?: string;
  className?: string;
};

/** 섹션 제목(label-small, secondary) + 우측 액션 — Figma 20:453, 20:499 */
export function SectionHeader({ title, action, id, className }: SectionHeaderProps) {
  return (
    <div className={cx(styles.header, className)}>
      <h2 id={id} className={cx('t-label-small', styles.title)}>
        {title}
      </h2>
      {action}
    </div>
  );
}
