import type { CSSProperties } from 'react';
import type { BarDatum } from '@/types/chat';
import { cx } from '@/lib/cx';
import styles from './HBarChart.module.css';

type HBarChartProps = {
  data: BarDatum[];
  /** 트랙 전체가 나타내는 값 (Figma: 980 → 112/114 ≈ 1,000) */
  max: number;
  formatValue?: (v: number) => string;
  'aria-label': string;
};

const defaultFormat = (v: number) => v.toLocaleString('ko-KR');

/** Figma: Horizontal Bar Chart (22:1026) — 1위 brand, 나머지 border-strong */
export function HBarChart({ data, max, formatValue = defaultFormat, ...aria }: HBarChartProps) {
  return (
    <ul className={styles.chart} role="img" aria-label={aria['aria-label']}>
      {data.map((d, i) => (
        <li key={d.label} className={styles.row} aria-hidden="true">
          <span className={cx('t-label-small', styles.label)}>{d.label}</span>
          <span className={styles.track}>
            <span
              className={cx(styles.bar, i === 0 && styles.barStrong)}
              style={{ '--w': `${Math.min(100, (d.value / max) * 100)}%` } as CSSProperties}
            />
          </span>
          <span className={cx('t-label-small', styles.value)}>{formatValue(d.value)}</span>
        </li>
      ))}
    </ul>
  );
}
