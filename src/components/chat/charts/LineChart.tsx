import type { LineDatum } from '@/types/chat';
import { cx } from '@/lib/cx';
import styles from './LineChart.module.css';

type LineChartProps = {
  data: LineDatum[];
  /** 한도 값 (점선) */
  limit: number;
  limitLabel: string;
  'aria-label': string;
};

/**
 * Figma 22:1008 — 200×96. 한도선 y8, 0 축 y76 (→ 68px = limit),
 * 점 x 14 / 72 / 130 / 188 (= 14 + 58·i)
 */
const LIMIT_Y = 8;
const AXIS_Y = 76;
const X0 = 14;
const X_STEP = 58;

/** Figma: Line Chart (22:1008) — 누적 사용량 vs 월 한도 */
export function LineChart({ data, limit, limitLabel, ...aria }: LineChartProps) {
  const y = (v: number) => AXIS_Y - (v / limit) * (AXIS_Y - LIMIT_Y);
  const pts = data.map((d, i) => ({ x: X0 + X_STEP * i, y: y(d.value), label: d.label }));

  return (
    <div className={styles.chart} role="img" aria-label={aria['aria-label']}>
      <span className={cx('t-label-small', styles.limitLabel)} aria-hidden="true">
        {limitLabel}
      </span>
      <svg className={styles.svg} width="200" height="96" viewBox="0 0 200 96" aria-hidden="true">
        <line x1="0" x2="200" y1={LIMIT_Y - 0.5} y2={LIMIT_Y - 0.5} className={styles.limit} />
        <rect x="0" y={AXIS_Y} width="200" height="1" className={styles.axis} />
        <polyline points={pts.map((p) => `${p.x},${p.y}`).join(' ')} className={styles.line} />
        {pts.map((p) => (
          <circle key={p.label} cx={p.x} cy={p.y} r="3.5" className={styles.point} />
        ))}
      </svg>
      {pts.map((p) => (
        <span
          key={p.label}
          className={cx('t-label-small', styles.xLabel)}
          style={{ left: p.x }}
          aria-hidden="true"
        >
          {p.label}
        </span>
      ))}
    </div>
  );
}
