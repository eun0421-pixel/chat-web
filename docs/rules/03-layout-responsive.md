# 규칙 03 — 레이아웃 · 반응형

> 기준 디자인: 1440×1024 데스크톱(Figma). 태블릿·모바일은 Figma에 없으므로 아래 규칙이 기준이다.

## 1. 앱 셸 (모든 페이지 공통)

```
┌──────┬──────────────────────────────────────────────┐
│      │                         [엔진 상태] [토글]   │ ← SystemControls: top 20, right 12
│ Side │                                              │
│ bar  │          ┌──── Content 756 ────┐             │
│ 76px │          │  페이지 내용         │             │ ← 사이드바 제외 영역에서 가로 중앙
│      │          └─────────────────────┘             │
│      │              Disclaimer (선택)               │
└──────┴──────────────────────────────────────────────┘
```

- 모든 페이지는 `AppShell` 안에서 렌더링한다. 페이지가 사이드바·시스템 컨트롤을 직접 그리지 않는다.
- Content 폭: `width: min(756px, 100% - 2 * 좌우 여백)`, `margin-inline: auto`.
- 배경 `--surface-neutral-primary`, 사이드바 `--surface-neutral-secondary` + 우측 1px `--border-neutral-secondary`.

### 페이지별 세로 배치
| 페이지 | 콘텐츠 시작 위치 | 비고 |
|---|---|---|
| 메인 | 화면 세로 중앙 정렬 (Figma top 245 ≈ 중앙) | Disclaimer 표시 |
| 검색 | top 120 | Disclaimer 숨김 |
| 채팅 | top 72, 메시지 영역 스크롤 + Composer 하단 고정 | Disclaimer는 Composer 아래 |

## 2. 그리드 규칙
- 그리드 gap은 `--spacing-extra-12`(12px).
- 카드 행(추천 질문, 최근 그래프): `display:grid; grid-template-columns: repeat(var(--cols), 1fr)`.
- 차트(채팅 기본 그리드안): 큰 차트 1개 전체 폭 + 하단 보조 차트 3열.

## 3. 브레이크포인트

| 이름 | 범위 | 사이드바 | Content 좌우 여백 | 카드 열 | 보조 차트 열 |
|---|---|---|---|---|---|
| Desktop | ≥ 1024px | 왼쪽 76px 고정 | 자동(중앙) | 4 | 3 |
| Tablet | 768–1023px | 왼쪽 76px 고정 | 24px | 2 | 2 (마지막 1개 전체 폭) |
| Mobile | < 768px | **하단 탭바 56px**로 전환(로고 숨김, 아이콘 3개) | 16px | 2 (문구 길면 1) | 1 |

- CSS 변수로 관리: `--bp-tablet: 768px`, `--bp-desktop: 1024px` (미디어쿼리는 px 직접값 사용, 주석에 변수명 표기).
- 모바일 SystemControls: 상단 우측 유지, 엔진 상태 라벨은 숨기고 dot만 표시.
- 모바일 Composer: 하단 고정, 첨부 버튼은 아이콘 전용(`iconOnly`)으로 전환.
- 검색 결과 항목: 모바일에서 메타 정보 줄바꿈 허용, 오른쪽 화살표 유지. 한국어는 `word-break: keep-all`.
- 검색바: 모바일에서 카테고리는 아이콘+chevron 만(`Select compact`, D-3) → 320px 에서도 입력칸 ≥ 110px.
- 엔진 상태(끊김): 모바일은 dot 만 보이므로 재연결 버튼 히트 영역 40px.
- 가로 스크롤 금지(차트 제외: 막대 차트는 최소 폭 확보 후 내부 가로 스크롤 허용).

## 4. 접근성 최소 기준
- 텍스트 대비 WCAG AA (tertiary #a2a4a7는 보조 정보에만 사용, 본문 금지).
- 모든 인터랙티브 요소 키보드 접근 + focus-visible 표시.
- 터치 영역 최소 32×32 (모바일 아이콘 버튼은 hit area 40 확장).
