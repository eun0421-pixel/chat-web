import type { CSSProperties } from 'react';
import type { BarDatum } from '@/types/chat';
import { cx } from '@/lib/cx';
import styles from './BarChart.module.css';

type BarChartProps = {
  data: BarDatum[];
  /** 세로축 최대값 (Figma 3,000) */
  max: number;
  /** 눈금 간격 (Figma 1,000) */
  step: number;
  /** 마지막 막대 강조 (Figma: 최신 월 brand) */
  highlightLast?: boolean;
  formatValue?: (v: number) => string;
  'aria-label': string;
};

/** 플롯 높이: 0 기준선 y142, 최대 y22 → 120px (Figma 22:949) */
const PLOT_HEIGHT = 120;

const defaultFormat = (v: number) => v.toLocaleString('ko-KR');
const tickLabel = (v: number) => (v === 0 ? '0' : `${v / 1000}k`);

/**
 * Figma: Bar Chart (22:949) — HTML/CSS 막대. 폭이 줄어도 글자 크기 유지.
 */
export function BarChart({
  data,
  max,
  step,
  highlightLast = true,
  formatValue = defaultFormat,
  ...aria
}: BarChartProps) {
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
  const px = (v: number) => (v / max) * PLOT_HEIGHT;

  return (
    <div className={styles.scroller}>
      <div
        className={styles.chart}
        role="img"
        aria-label={aria['aria-label']}
        style={{ '--count': data.length } as CSSProperties}
      >
        {ticks.map((t) => (
          <div key={t} className={styles.tick} style={{ '--y': `${px(t)}px` } as CSSProperties}>
            <span className={cx('t-label-small', styles.tickLabel)}>{tickLabel(t)}</span>
            <span className={styles.grid} />
          </div>
        ))}
        <ol className={styles.plot} aria-hidden="true">
          {data.map((d, i) => {
            const strong = highlightLast && i === data.length - 1;
            return (
              <li
                key={d.label}
                className={styles.slot}
                style={{ '--h': `${px(d.value)}px` } as CSSProperties}
              >
                <span className={cx('t-label-small', styles.value, strong && styles.valueStrong)}>
                  {formatValue(d.value)}
                </span>
                <span className={cx(styles.bar, strong && styles.barStrong)} />
                <span className={cx('t-label-small', styles.label)}>{d.label}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
