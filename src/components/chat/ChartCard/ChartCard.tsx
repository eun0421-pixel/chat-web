import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/Badge';
import { cx } from '@/lib/cx';
import styles from './ChartCard.module.css';

type ChartCardProps = {
  badge: string;
  /** 1순위 강조 배지 */
  primary?: boolean;
  title: string;
  reason: string;
  kpi?: { label: string; value: string; delta: string };
  children: ReactNode;
  className?: string;
};

/** Figma: 차트 카드 (22:938 / 22:977~979) — 배지 · 제목 · 사유 · (KPI) · 차트 */
export function ChartCard({ badge, primary, title, reason, kpi, children, className }: ChartCardProps) {
  return (
    <article className={cx(styles.card, className)}>
      <div className={styles.headerRow}>
        <header className={styles.header}>
          <Badge label={badge} tone={primary ? 'brand' : 'neutral'} />
          <h3 className={cx('t-body-medium', styles.title)}>{title}</h3>
          <p className={cx('t-body-small', styles.reason)}>{reason}</p>
        </header>
        {kpi && (
          <dl className={styles.kpi}>
            <dt className={cx('t-label-small', styles.kpiLabel)}>{kpi.label}</dt>
            <dd className={cx('t-heading-h1', styles.kpiValue)}>{kpi.value}</dd>
            <dd className={cx('t-label-small', styles.kpiDelta)}>{kpi.delta}</dd>
          </dl>
        )}
      </div>
      <div className={styles.body}>{children}</div>
    </article>
  );
}
