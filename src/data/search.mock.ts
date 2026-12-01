import { Layers, ShieldCheck, type LucideIcon } from 'lucide-react';
import { Activity, FileText, TrendingUp } from '@/components/ui/Icon';
import type { MenuItem } from '@/components/ui/Menu';

/* ───────── 화면 문구 ───────── */
export const SEARCH_COPY = {
  title: '무엇을 찾고 계신가요?',
  subtitle: '키워드로 설비·자재 데이터와 리포트, 그래프를 검색해 보세요',
  placeholder: '검색어를 입력하세요',
  submit: '검색',
  resetFilters: '필터 초기화',
  popularTitle: '인기 키워드',
  popularTitleEmpty: '이런 키워드는 어떠세요?',
  recentTitle: '최근에 만든 그래프',
  viewAll: '전체 보기',
  more: '결과 더보기',
  searching: '검색 중…',
  summary: (q: string, n: number) => `‘${q}’ 검색 결과 ${n}건`,
  empty: {
    title: '검색 결과가 없습니다',
    description: '검색어의 철자를 확인하거나, 다른 키워드 또는 카테고리로 다시 검색해 보세요.',
    searchAll: '전체 도메인에서 검색',
  },
  error: {
    title: '검색 서비스에 연결할 수 없습니다',
    description: '분석 엔진과의 연결이 끊어져 검색을 진행할 수 없어요.\n잠시 후 다시 시도해 주세요.',
    retry: '다시 시도',
    home: '홈으로',
  },
};

/* ───────── 옵션 ('all' = 미선택 → placeholder 모양) ───────── */
export const ALL = 'all';

export const CATEGORY_OPTIONS: MenuItem[] = [
  { value: ALL, label: '전체 도메인' },
  { value: 'equipment', label: '설비 데이터' },
  { value: 'material', label: '자재 데이터' },
];

export const PERIOD_OPTIONS: MenuItem[] = [
  { value: ALL, label: '전체' },
  { value: '7d', label: '최근 7일' },
  { value: '30d', label: '최근 30일' },
  { value: '90d', label: '최근 90일' },
];

export type ResultType = 'equipment' | 'material' | 'graph' | 'document' | 'safety';

export const TYPE_OPTIONS: MenuItem[] = [
  { value: ALL, label: '전체' },
  { value: 'equipment', label: '설비 데이터' },
  { value: 'material', label: '자재 데이터' },
  { value: 'graph', label: '그래프' },
  { value: 'document', label: '문서' },
  { value: 'safety', label: '안전 점검' },
];

export const SORT_OPTIONS: MenuItem[] = [
  { value: 'relevance', label: '정확도순' },
  { value: 'latest', label: '최신순' },
];

export const TYPE_META: Record<ResultType, { label: string; icon: LucideIcon }> = {
  equipment: { label: '설비 데이터', icon: Activity },
  material: { label: '자재 데이터', icon: Layers },
  graph: { label: '그래프', icon: TrendingUp },
  document: { label: '문서', icon: FileText },
  safety: { label: '안전 점검', icon: ShieldCheck },
};

/* ───────── 기본 화면 데이터 ───────── */
export const POPULAR_KEYWORDS = [
  '설비 온도 이상',
  '자재 입출고',
  '주간 작업일지',
  '진동 센서',
  '안전 점검',
  '불량률 추이',
];

export type RecentGraph = { id: string; title: string; createdAt: string; icon: LucideIcon };

export const RECENT_GRAPHS: RecentGraph[] = [
  { id: 'g1', title: '설비 A 온도 추이', createdAt: '11.30', icon: TrendingUp },
  { id: 'g2', title: '라인별 불량률 비교', createdAt: '11.28', icon: Activity },
  { id: 'g3', title: '자재 재고 현황', createdAt: '11.27', icon: Layers },
  { id: 'g4', title: '주간 가동률 리포트', createdAt: '11.25', icon: FileText },
];

/* ───────── 검색 대상 목업 ───────── */
export type SearchDoc = {
  id: string;
  type: ResultType;
  /** 카테고리(검색바) 기준 도메인 */
  domain: 'equipment' | 'material';
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  keywords: string[];
};

export const SEARCH_DOCS: SearchDoc[] = [
  { id: 'd1', type: 'equipment', domain: 'equipment', title: '설비 A 온도 이상 감지 이력', description: '3라인 설비 A의 최근 30일 온도 이상 감지 12건과 조치 내역', date: '2026-11-30', keywords: ['설비', '온도', '이상', '감지'] },
  { id: 'd2', type: 'graph', domain: 'equipment', title: '설비 온도 추이 그래프 (주간)', description: '라인별 평균 설비 온도를 주 단위로 비교한 그래프', date: '2026-11-28', keywords: ['설비', '온도', '추이', '그래프'] },
  { id: 'd3', type: 'document', domain: 'equipment', title: '설비 온도 관리 기준서 v2.1', description: '설비별 정상 온도 범위와 이상 시 조치 절차', date: '2026-11-20', keywords: ['설비', '온도', '기준서'] },
  { id: 'd4', type: 'safety', domain: 'equipment', title: '냉각 설비 점검 체크리스트', description: '설비 온도 상승 시 확인해야 할 안전 점검 항목', date: '2026-11-12', keywords: ['설비', '온도', '냉각', '안전', '점검'] },
  { id: 'd5', type: 'equipment', domain: 'equipment', title: '2라인 설비 온도 센서 교체 이력', description: '온도 센서 오작동으로 인한 교체 3건과 교체 후 측정값', date: '2026-11-08', keywords: ['설비', '온도', '센서'] },
  { id: 'd6', type: 'graph', domain: 'equipment', title: '설비별 온도 편차 히트맵', description: '설비 12대의 시간대별 온도 편차를 비교한 히트맵', date: '2026-10-30', keywords: ['설비', '온도', '편차'] },
  { id: 'd7', type: 'equipment', domain: 'equipment', title: '진동 센서 이상 알림 이력', description: '1라인 모터 진동 센서의 임계치 초과 알림 8건', date: '2026-11-26', keywords: ['진동', '센서', '이상', '설비'] },
  { id: 'd8', type: 'material', domain: 'material', title: '11월 자재 입출고 현황', description: '주요 자재 24종의 입고·출고 수량과 재고 변동', date: '2026-11-29', keywords: ['자재', '입출고', '재고'] },
  { id: 'd9', type: 'graph', domain: 'material', title: '자재 재고 추이 그래프', description: '최근 3개월 주요 자재 재고 수준 변화', date: '2026-11-27', keywords: ['자재', '재고', '그래프'] },
  { id: 'd10', type: 'document', domain: 'equipment', title: '주간 작업일지 (11월 4주차)', description: '현장 작업 내역, 특이사항, 다음 주 작업 계획', date: '2026-11-28', keywords: ['주간', '작업일지', '작업'] },
  { id: 'd11', type: 'safety', domain: 'equipment', title: '11월 정기 안전 점검 결과', description: '전 라인 안전 점검 64개 항목 중 지적 사항 5건', date: '2026-11-15', keywords: ['안전', '점검'] },
  { id: 'd12', type: 'graph', domain: 'equipment', title: '라인별 불량률 추이', description: '라인 1~4의 주간 불량률 변화와 목표 대비 현황', date: '2026-11-28', keywords: ['불량률', '추이', '그래프'] },
];
