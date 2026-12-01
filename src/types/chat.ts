/** 차트 데이터 — 목업/API 공통 형태 */
export type BarDatum = { label: string; value: number };
export type DonutDatum = { label: string; value: number }; // value: 퍼센트(합 100)
export type LineDatum = { label: string; value: number };

export type ChartSpec =
  | { kind: 'bar'; data: BarDatum[]; max: number; step: number }
  | { kind: 'donut'; data: DonutDatum[] }
  | { kind: 'line'; data: LineDatum[]; limit: number; limitLabel: string }
  | { kind: 'hbar'; data: BarDatum[]; max: number };

export type ReportChart = {
  id: string;
  /** 예: "막대 그래프" — 배지는 "N순위 · {typeLabel}" */
  typeLabel: string;
  title: string;
  reason: string;
  kpi?: { label: string; value: string; delta: string };
  chart: ChartSpec;
};

export type ChatMessage =
  | { id: string; role: 'user'; text: string }
  | { id: string; role: 'assistant'; kind: 'report'; intro: string; charts: ReportChart[] }
  | { id: string; role: 'assistant'; kind: 'typing' };
