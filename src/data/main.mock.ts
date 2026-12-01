import {
  ClipboardList,
  Gauge,
  PackageSearch,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Activity, FileText, TrendingUp } from '@/components/ui/Icon';

export type SuggestedPrompt = { id: string; text: string; icon: LucideIcon };

/** 로그인 사용자 — API 연동 전 목업 */
export const CURRENT_USER = { displayName: '홍길동님' };

export const MAIN_COPY = {
  greeting: '안녕하세요,',
  title: '무엇이 궁금하신가요?',
  subtitle: '자주 쓰는 질문을 선택하거나\n직접 질문을 입력해 보세요',
  refresh: '추천 질문 새로고침',
  placeholder: '무엇이든 물어보세요....',
};

/**
 * 추천 질문 풀. 앞 4개가 Figma(13:550) 기본 노출 문구.
 * '새로고침' 시 4개씩 순환한다.
 */
export const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  { id: 'p1', text: '설비 이상 징후 원인과\n조치 이력 찾아줘', icon: Activity },
  { id: 'p2', text: '이번 주 현장 작업일지\n요약해줘', icon: FileText },
  { id: 'p3', text: '자재 입출고 데이터에서\n이상 패턴 분석해줘', icon: TrendingUp },
  { id: 'p4', text: '안전 점검 체크리스트\n초안 작성해줘', icon: ShieldCheck },
  { id: 'p5', text: '라인별 설비 가동률\n비교해줘', icon: Gauge },
  { id: 'p6', text: '재고 부족 예상 자재\n목록 뽑아줘', icon: PackageSearch },
  { id: 'p7', text: '이번 달 정비 일정\n정리해줘', icon: Wrench },
  { id: 'p8', text: '주간 불량률 보고서\n초안 만들어줘', icon: ClipboardList },
];
