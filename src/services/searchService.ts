import { ALL, SEARCH_DOCS, type SearchDoc } from '@/data/search.mock';

export type SearchParams = {
  query: string;
  category: string;
  period: string;
  type: string;
  sort: string;
};

export class EngineDisconnectedError extends Error {
  constructor() {
    super('분석 엔진 연결 끊김');
    this.name = 'EngineDisconnectedError';
  }
}

/** 목업 기준일 — 결과가 날짜에 따라 바뀌지 않도록 고정 */
const MOCK_TODAY = new Date('2026-12-01T00:00:00');
const PERIOD_DAYS: Record<string, number> = { '7d': 7, '30d': 30, '90d': 90 };
const MOCK_LATENCY_MS = 300;

function score(doc: SearchDoc, tokens: string[]): number {
  const haystack = [doc.title, doc.description, ...doc.keywords].join(' ').toLowerCase();
  return tokens.reduce((sum, t) => sum + (haystack.includes(t) ? 1 : 0), 0);
}

/**
 * 검색 목업 서비스. API 연동 시 이 함수의 구현만 교체한다.
 * @param forceError true 면 엔진 연결 끊김 오류를 반환 (오류 상태 확인용)
 */
export async function searchDocuments(
  params: SearchParams,
  { forceError = false, signal }: { forceError?: boolean; signal?: AbortSignal } = {},
): Promise<SearchDoc[]> {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, MOCK_LATENCY_MS);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
  if (forceError) throw new EngineDisconnectedError();

  const tokens = params.query.toLowerCase().split(/\s+/).filter(Boolean);
  const days = PERIOD_DAYS[params.period];

  const matched = SEARCH_DOCS.map((doc) => ({ doc, hits: score(doc, tokens) })).filter(
    ({ doc, hits }) => {
      if (hits < tokens.length) return false; // 모든 단어 포함
      if (params.category !== ALL && doc.domain !== params.category) return false;
      if (params.type !== ALL && doc.type !== params.type) return false;
      if (days) {
        const diff = (MOCK_TODAY.getTime() - new Date(doc.date).getTime()) / 86_400_000;
        if (diff > days) return false;
      }
      return true;
    },
  );

  matched.sort((a, b) =>
    params.sort === 'latest'
      ? b.doc.date.localeCompare(a.doc.date)
      : b.hits - a.hits || b.doc.date.localeCompare(a.doc.date),
  );
  return matched.map(({ doc }) => doc);
}
