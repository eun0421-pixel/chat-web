import { REPORT_CHARTS, REPORT_INTRO } from '@/data/chat.mock';
import type { ReportChart } from '@/types/chat';

const MOCK_LATENCY_MS = 800;

export type ReportReply = { intro: string; charts: ReportChart[] };

/**
 * AI 답변 목업. 지금은 어떤 질문이든 Figma 의 보고서 답변을 돌려준다.
 * '다른 그래프' 요청이면 순서를 한 칸씩 돌린 답변을 준다.
 * API 연동 시 이 함수의 구현만 교체한다.
 */
export async function askAssistant(
  question: string,
  { signal }: { signal?: AbortSignal } = {},
): Promise<ReportReply> {
  await new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, MOCK_LATENCY_MS);
    signal?.addEventListener('abort', () => {
      clearTimeout(t);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });

  if (/다른 그래프/.test(question)) {
    const [head, ...tail] = REPORT_CHARTS;
    return {
      intro: '다른 조합으로 그래프 순서를 다시 제안드려요. 비중과 누적 흐름을 먼저 보여주는 구성이에요.',
      charts: [...tail, head],
    };
  }
  return { intro: REPORT_INTRO, charts: REPORT_CHARTS };
}
