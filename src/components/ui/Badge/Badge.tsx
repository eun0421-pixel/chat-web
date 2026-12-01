import { cx } from '@/lib/cx';
import styles from './Badge.module.css';

type BadgeProps = {
  label: string;
  /** brand: 1순위(22:941) / neutral: 그 외(22:981) */
  tone?: 'brand' | 'neutral';
  className?: string;
};

/** Figma: 차트 순위 배지 — pill, 패딩 2·10, label-small */
export function Badge({ label, tone = 'neutral', className }: BadgeProps) {
  return <span className={cx('t-label-small', styles.badge, styles[tone], className)}>{label}</span>;
}
