import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import { CardGrid } from '@/components/layout/CardGrid';
import { PageHeading } from '@/components/layout/PageHeading';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { SearchBar } from '@/components/search/SearchBar';
import { SearchResultItem } from '@/components/search/SearchResultItem';
import { Button } from '@/components/ui/Button';
import { Activity, Icon, RefreshCw } from '@/components/ui/Icon';
import { PromptCard } from '@/components/ui/PromptCard';
import { Select } from '@/components/ui/Select';
import { StatePanel } from '@/components/ui/StatePanel';
import { useEngineStatus } from '@/context/EngineStatusContext';
import {
  ALL,
  CATEGORY_OPTIONS,
  PERIOD_OPTIONS,
  POPULAR_KEYWORDS,
  RECENT_GRAPHS,
  SEARCH_COPY,
  SORT_OPTIONS,
  TYPE_META,
  TYPE_OPTIONS,
  type SearchDoc,
} from '@/data/search.mock';
import { cx } from '@/lib/cx';
import { searchDocuments } from '@/services/searchService';
import styles from './SearchPage.module.css';

const PAGE_SIZE = 4;

type Status = 'idle' | 'loading' | 'success' | 'error';

const formatDate = (iso: string) => iso.replace(/-/g, '.');

/** Figma: Search Page (20:342) — 기본 · 카테고리 · 결과 · 결과 없음 · 오류 */
export function SearchPage() {
  const navigate = useNavigate();
  const { status: engineStatus, setStatus: setEngineStatus } = useEngineStatus();
  const [params, setParams] = useSearchParams();

  const q = params.get('q') ?? '';
  const category = params.get('category') ?? ALL;
  const period = params.get('period') ?? ALL;
  const type = params.get('type') ?? ALL;
  const sort = params.get('sort') ?? SORT_OPTIONS[0].value;
  const forceError = params.get('mock') === 'error';

  const [draft, setDraft] = useState(q);
  const [status, setStatus] = useState<Status>('idle');
  const [results, setResults] = useState<SearchDoc[]>([]);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // URL 의 검색어가 바뀌면(인기 키워드, 뒤로가기 등) 입력값 동기화
  useEffect(() => setDraft(q), [q]);

  useEffect(() => {
    if (!q) {
      setStatus('idle');
      setResults([]);
      return;
    }
    const controller = new AbortController();
    setStatus('loading');
    searchDocuments(
      { query: q, category, period, type, sort },
      { forceError, signal: controller.signal },
    )
      .then((docs) => {
        setResults(docs);
        setVisible(PAGE_SIZE);
        setStatus('success');
        setEngineStatus('connected');
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setStatus('error');
        setEngineStatus('disconnected');
      });
    return () => controller.abort();
  }, [q, category, period, type, sort, forceError, setEngineStatus]);

  // 상단 엔진 상태로 재연결(D-2)되면, 오류 화면이던 검색을 자동 재시도
  const prevEngine = useRef(engineStatus);
  useEffect(() => {
    const was = prevEngine.current;
    prevEngine.current = engineStatus;
    if (status === 'error' && was === 'disconnected' && engineStatus === 'connected') {
      update({ mock: null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engineStatus]);

  /** 쿼리 파라미터 갱신 (값이 'all'/빈 값이면 제거) */
  const update = (next: Record<string, string | null>) => {
    setParams(
      (prev) => {
        const p = new URLSearchParams(prev);
        Object.entries(next).forEach(([k, v]) => (v && v !== ALL ? p.set(k, v) : p.delete(k)));
        return p;
      },
      { replace: false },
    );
  };

  const resetFilters = () => update({ period: null, type: null });
  const isError = status === 'error';
  const hasQuery = Boolean(q);
  const isEmpty = status === 'success' && results.length === 0;

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <PageHeading title={SEARCH_COPY.title} subtitle={SEARCH_COPY.subtitle} />

        <div className={styles.searchBar}>
          <SearchBar
            query={draft}
            onQueryChange={setDraft}
            category={category}
            categoryPlaceholderValue={ALL}
            onCategoryChange={(v) => update({ category: v })}
            categoryOptions={CATEGORY_OPTIONS}
            categoryPlaceholder={CATEGORY_OPTIONS[0].label}
            onSubmit={() => update({ q: draft.trim() || null })}
            placeholder={SEARCH_COPY.placeholder}
            submitLabel={SEARCH_COPY.submit}
            disabled={isError}
          />
        </div>

        <div className={styles.filters}>
          <Select
            appearance="field"
            size="sm"
            align="start"
            aria-label="기간"
            valuePrefix="기간"
            placeholder="기간: 전체"
            options={PERIOD_OPTIONS}
            value={period}
            placeholderValue={ALL}
            onChange={(v) => update({ period: v })}
            disabled={isError}
          />
          <Select
            appearance="field"
            size="sm"
            align="start"
            aria-label="유형"
            valuePrefix="유형"
            placeholder="유형: 전체"
            options={TYPE_OPTIONS}
            value={type}
            placeholderValue={ALL}
            onChange={(v) => update({ type: v })}
            disabled={isError}
          />
          {!isError && (
            <Button
              variant="ghost"
              size="sm"
              className={styles.resetButton}
              icon={<Icon icon={RefreshCw} />}
              onClick={resetFilters}
            >
              {SEARCH_COPY.resetFilters}
            </Button>
          )}
        </div>

        {/* ───── 오류 ───── */}
        {isError && (
          <div className={styles.section}>
            <StatePanel
              tone="error"
              icon={Activity}
              title={SEARCH_COPY.error.title}
              description={SEARCH_COPY.error.description}
              actions={
                <>
                  <Button
                    variant="main"
                    size="sm"
                    icon={<Icon icon={RefreshCw} />}
                    onClick={() => update({ mock: null })}
                  >
                    {SEARCH_COPY.error.retry}
                  </Button>
                  <Button variant="outlined" size="sm" onClick={() => navigate('/')}>
                    {SEARCH_COPY.error.home}
                  </Button>
                </>
              }
            />
          </div>
        )}

        {/* ───── 결과 요약 ───── */}
        {hasQuery && !isError && (
          <div className={cx(styles.section, styles.summary)} aria-live="polite">
            <p className={cx('t-body-medium', styles.count)}>
              {status === 'loading' ? SEARCH_COPY.searching : SEARCH_COPY.summary(q, results.length)}
            </p>
            <Select
              appearance="field"
              size="sm"
              aria-label="정렬"
              placeholder={SORT_OPTIONS[0].label}
              options={SORT_OPTIONS}
              value={sort}
              onChange={(v) => update({ sort: v === SORT_OPTIONS[0].value ? null : v })}
            />
          </div>
        )}

        {/* ───── 결과 목록 ───── */}
        {hasQuery && !isError && results.length > 0 && (
          <>
            <ul className={styles.results} aria-busy={status === 'loading'}>
              {results.slice(0, visible).map((doc) => (
                <li key={doc.id}>
                  <SearchResultItem
                    icon={TYPE_META[doc.type].icon}
                    title={doc.title}
                    description={doc.description}
                    meta={`${TYPE_META[doc.type].label} · ${formatDate(doc.date)}`}
                    onOpen={() => navigate(`/documents/${doc.id}`)}
                  />
                </li>
              ))}
            </ul>
            {visible < results.length && (
              <div className={styles.more}>
                <Button
                  variant="outlined"
                  size="sm"
                  trailingIcon={<Icon icon={ChevronDown} />}
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                >
                  {SEARCH_COPY.more}
                </Button>
              </div>
            )}
          </>
        )}

        {/* ───── 결과 없음 ───── */}
        {isEmpty && (
          <div className={styles.section}>
            <StatePanel
              icon={Search}
              title={SEARCH_COPY.empty.title}
              description={SEARCH_COPY.empty.description}
              actions={
                <>
                  <Button
                    variant="outlined"
                    size="sm"
                    icon={<Icon icon={RefreshCw} />}
                    onClick={resetFilters}
                  >
                    {SEARCH_COPY.resetFilters}
                  </Button>
                  <Button variant="main" size="sm" onClick={() => update({ category: null })}>
                    {SEARCH_COPY.empty.searchAll}
                  </Button>
                </>
              }
            />
          </div>
        )}

        {/* ───── 인기 키워드 (기본 · 결과 없음) ───── */}
        {(!hasQuery || isEmpty) && (
          <section className={styles.section} aria-labelledby="popular-title">
            <SectionHeader
              id="popular-title"
              title={isEmpty ? SEARCH_COPY.popularTitleEmpty : SEARCH_COPY.popularTitle}
            />
            <ul className={styles.chips}>
              {POPULAR_KEYWORDS.map((keyword, i) => (
                <li key={keyword}>
                  <Button
                    variant="outlined"
                    size="sm"
                    aria-label={`${i + 1}위 ${keyword}`}
                    onClick={() => update({ q: keyword })}
                  >
                    {/* Figma 텍스트 그대로: "1  설비 온도 이상" (공백 2칸) */}
                    <span className={styles.chipLabel}>{`${i + 1}  ${keyword}`}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ───── 최근 그래프 (기본) ───── */}
        {!hasQuery && (
          <section className={styles.section} aria-labelledby="recent-title">
            <SectionHeader
              id="recent-title"
              title={SEARCH_COPY.recentTitle}
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  trailingIcon={<Icon icon={ChevronDown} />}
                  onClick={() => navigate('/graphs')}
                >
                  {SEARCH_COPY.viewAll}
                </Button>
              }
            />
            <CardGrid aria-label={SEARCH_COPY.recentTitle}>
              {RECENT_GRAPHS.map((g) => (
                <PromptCard
                  key={g.id}
                  text={`${g.title}\n${g.createdAt} 생성`}
                  icon={g.icon}
                  onSelect={() => navigate(`/graphs/${g.id}`)}
                />
              ))}
            </CardGrid>
          </section>
        )}
      </div>
    </div>
  );
}
