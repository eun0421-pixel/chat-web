import type { DonutDatum } from '@/types/chat';
import { cx } from '@/lib/cx';
import styles from './DonutChart.module.css';

type DonutChartProps = {
  data: DonutDatum[];
  'aria-label': string;
};

/** Figma 22:985: 지름 88, 바깥 r44 · 안쪽 r26.4 → 링 중심 r35.2, 두께 17.6 */
const R = 35.2;
const STROKE = 17.6;
const C = 2 * Math.PI * R;
const SERIES = ['var(--chart-series-1)', 'var(--chart-series-2)', 'var(--chart-series-3)', 'var(--chart-series-4)'];

/** Figma: Donut Chart (22:985) — 12시부터 시계방향, 중앙에 1위 비율, 오른쪽 범례 */
export function DonutChart({ data, ...aria }: DonutChartProps) {
  let offset = 0;
  return (
    <div className={styles.chart} role="img" aria-label={aria['aria-label']}>
      <svg className={styles.donut} width="88" height="88" viewBox="0 0 88 88" aria-hidden="true">
        <g transform="rotate(-90 44 44)">
          {data.map((d, i) => {
            const len = (d.value / 100) * C;
            const seg = (
              <circle
                key={d.label}
                cx="44"
                cy="44"
                r={R}
                fill="none"
                stroke={SERIES[i % SERIES.length]}
                strokeWidth={STROKE}
                strokeDasharray={`${len} ${C - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return seg;
          })}
        </g>
      </svg>
      <span className={cx('t-label-small', styles.center)} aria-hidden="true">
        {data[0]?.value}%
      </span>
      <ul className={styles.legend} aria-hidden="true">
        {data.map((d, i) => (
          <li key={d.label} className={styles.row}>
            <span className={styles.dot} style={{ background: SERIES[i % SERIES.length] }} />
            <span className={cx('t-label-small', styles.name)}>{d.label}</span>
            <span className={cx('t-label-small', styles.value)}>{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
