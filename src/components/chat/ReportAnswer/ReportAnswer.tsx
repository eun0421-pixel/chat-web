import { ChartCard } from '@/components/chat/ChartCard';
import { BarChart, DonutChart, HBarChart, LineChart } from '@/components/chat/charts';
import { Button } from '@/components/ui/Button';
import { FileText, Icon, RefreshCw } from '@/components/ui/Icon';
import type { ChartSpec, ReportChart } from '@/types/chat';
import { cx } from '@/lib/cx';
import styles from './ReportAnswer.module.css';

export type ReportAction = 'create' | 'reorder' | 'suggest';

type ReportAnswerProps = {
  intro: string;
  charts: ReportChart[];
  actionLabels: Record<ReportAction, string>;
  onAction: (action: ReportAction, charts: ReportChart[]) => void;
  /** 진행 중이면 액션 비활성 */
  disabled?: boolean;
};

const summarize = (c: ReportChart) => {
  const s = c.chart;
  const pairs =
    s.kind === 'donut'
      ? s.data.map((d) => `${d.label} ${d.value}%`)
      : s.data.map((d) => `${d.label} ${d.value.toLocaleString('ko-KR')}`);
  return `${c.title}: ${pairs.join(', ')}`;
};

function ChartView({ spec, label }: { spec: ChartSpec; label: string }) {
  switch (spec.kind) {
    case 'bar':
      return <BarChart data={spec.data} max={spec.max} step={spec.step} aria-label={label} />;
    case 'donut':
      return <DonutChart data={spec.data} aria-label={label} />;
    case 'line':
      return <LineChart data={spec.data} limit={spec.limit} limitLabel={spec.limitLabel} aria-label={label} />;
    case 'hbar':
      return <HBarChart data={spec.data} max={spec.max} aria-label={label} />;
  }
}

/**
 * Figma: Answer (22:936) — 채택안 기본 그리드: 1순위 전체 폭 + 2~4순위 3열 + 액션
 */
export function ReportAnswer({ intro, charts, actionLabels, onAction, disabled }: ReportAnswerProps) {
  const [first, ...rest] = charts;
  const card = (c: ReportChart, i: number) => (
    <ChartCard
      key={c.id}
      badge={`${i + 1}순위 · ${c.typeLabel}`}
      primary={i === 0}
      title={c.title}
      reason={c.reason}
      kpi={c.kpi}
    >
      <ChartView spec={c.chart} label={summarize(c)} />
    </ChartCard>
  );

  return (
    <>
      <p className={cx('t-body-medium', styles.intro)}>{intro}</p>
      {first && card(first, 0)}
      {rest.length > 0 && <div className={styles.secondary}>{rest.map((c, i) => card(c, i + 1))}</div>}
      <div className={styles.actions}>
        <Button
          variant="main"
          size="sm"
          icon={<Icon icon={FileText} />}
          disabled={disabled}
          onClick={() => onAction('create', charts)}
        >
          {actionLabels.create}
        </Button>
        <Button variant="outlined" size="sm" disabled={disabled} onClick={() => onAction('reorder', charts)}>
          {actionLabels.reorder}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          icon={<Icon icon={RefreshCw} />}
          disabled={disabled}
          onClick={() => onAction('suggest', charts)}
        >
          {actionLabels.suggest}
        </Button>
      </div>
    </>
  );
}
