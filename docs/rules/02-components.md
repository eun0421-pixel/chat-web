# 규칙 02 — 컴포넌트

> 스택: React 18 + Vite + TypeScript, 스타일은 CSS Modules + `tokens.css` 변수.
> 새 컴포넌트를 만들거나 수정하기 전에 이 문서와 [01-design-tokens.md](01-design-tokens.md)를 읽는다.

## 원칙
1. **먼저 찾고, 없으면 만든다.** 아래 목록에 있는 컴포넌트는 반드시 재사용한다. 페이지 안에 같은 UI를 새로 마크업하지 않는다.
2. 새 컴포넌트를 만들면 **이 문서 목록에 즉시 추가**한다 (이름·경로·Figma node·props).
3. 구현 전 해당 Figma node를 `get_design_context`로 조회해 수치를 확인한다. 스크린샷은 비교 기준일 뿐 자산으로 쓰지 않는다.
4. 컴포넌트 1개 = 폴더 1개: `Button/Button.tsx`, `Button/Button.module.css`, `Button/index.ts`.
5. props 이름은 Figma variant 속성을 따른다: `type`→`variant`, `size`, `disabled`, `iconOnly`.
6. 텍스트·데이터는 props로 받는다. 컴포넌트 안에 화면 문구 하드코딩 금지.
7. 시맨틱 요소 사용: 클릭 가능한 것은 `<button>`/`<a>`, 아이콘 전용 버튼은 `aria-label` 필수.

## 상태 규칙 (Figma 미정의 상태의 임시 공통 규칙)

| 상태 | 규칙 |
|---|---|
| Default / Disabled | Figma variant 값 그대로 |
| Hover | Main: 배경 밝기 92% (`filter: brightness(.92)`) · Alternative/Outlined/Ghost/카드: 배경 `--surface-neutral-tertiary`, 카드는 테두리 `--border-neutral-strong` |
| Pressed | Hover + `transform: scale(.98)` |
| Focus-visible | `box-shadow: var(--focus-ring)` (마우스 클릭 시 미표시) |
| Loading | 아이콘 자리에 회전 refresh-cw, 버튼 비활성 처리 |
| Disabled | `disabled` 속성 + `cursor: not-allowed`, hover 효과 없음 |
| 테두리 | Figma 에 테두리가 있는 타입(Outlined, Field Disabled)에만 border. 투명 border 금지(폭이 2px 커짐 — 검증 V-21) |
| 모바일 터치 | 767px 이하에서 S 버튼·아이콘 버튼·토글은 `::after` 로 히트 영역만 확장(36/40px), 보이는 크기는 Figma 유지 |

Figma에 해당 상태 디자인이 추가되면 이 표를 갱신한다.

## 아이콘
- `lucide-react` 를 **반드시 `Icon` 래퍼(`components/ui/Icon`)로** 사용: `<Icon icon={Activity} />`. 기본 `size 14`, `strokeWidth 1` + `absoluteStrokeWidth`(Figma의 실제 1px 선), 색은 `currentColor`.
- 테마 sun/moon만 `size={16}`.
- 매핑: arrow-right, chevron-down, refresh-cw, circle-plus, image, layers, search, book-open, message-square, activity, file-text, trending-up, shield-check, sun, moon.
- Lucide 모양이 Figma와 다르면 Figma path 를 24 좌표로 변환해 `components/ui/Icon/figmaIcons.ts`(`createLucideIcon`)에 추가하고, **`@/components/ui/Icon` 에서 import** 한다.
  - 현재 Figma 원본 사용: `Activity`, `FileText`, `MessageSquare`, `RefreshCw`, `TrendingUp` (검증 V-42/43)
  - 이 5개는 `lucide-react` 에서 직접 import 금지.
- 로고는 Figma node 13:775 SVG를 `src/assets/logo.svg`로 저장해 사용.

## 컴포넌트 목록

### 공통 UI — `src/components/ui/`
상태: ✅ 구현됨 / ⬜ 예정

| 컴포넌트 | 상태 | Figma node | Props (요약) | 비고 |
|---|---|---|---|---|
| `Icon` | ✅ | — | `icon: LucideIcon`, `size?: 14\|16\|18`, `strokeWidth?` | 모든 아이콘은 이 래퍼 사용 |
| `Button` | ✅ | 13:609 | `variant: 'main'\|'alternative'\|'outlined'\|'ghost'`, `size: 'md'\|'sm'`, `iconOnly?`(true면 `aria-label` 필수), `icon?`, `trailingIcon?`, `disabled?` | M=32px, S=28px, pill, 좌우 패딩 spacing-10, 아이콘-라벨 gap spacing-05 |
| `PromptCard` | ✅ | 13:738 | `text`('\n' 줄바꿈), `icon`, `disabled?`, `onSelect(text)` | 180×112 기준, 패딩 15, 라벨 label-small |
| `EngineStatus` | ✅ | 13:745 | `status`, `label`, `hideLabel?`, `onReconnect?`, `reconnecting?`, `reconnectLabel?` | dot 7px(연결 success / 끊김 icon-tertiary) + label-small. 끊김 + `onReconnect` 이면 버튼(D-2): 모양 동일, hover 시 밑줄, 모바일 히트 40px |
| `ThemeToggle` | ✅ | 13:804 | `mode: 'light'\|'dark'`, `onChange`, `disabled?` | 60×28, `role="switch"`. `<html data-theme>` 변경 → tokens.css 다크 블록 적용. Dark 트랙 `--surface-neutral-strong-inverse` |
| `Select` | ✅ | 13:817 / 13:756 | `options`, `value`, `placeholder`, `placeholderValue?`(이 값이면 트리거는 placeholder 모양, 메뉴는 선택 표시), `onChange`, `icon?`, `size?`, `align?`, `appearance?: 'button'\|'field'`, `valuePrefix?`, `compact?`(텍스트 없이 아이콘+chevron, D-3), `aria-label` | button=pill(Composer Scope), field=Field/Select(반경 14, Disabled 테두리 — 검색 카테고리·필터·정렬). 키보드(↑↓ Enter Esc), 바깥 클릭 닫힘 |
| `Menu` | ✅ | 13:790 | `items`, `selectedValue?`, `onSelect`, `size?` | 폭 176, 선택 항목 tertiary 배경. 그림자는 팝오버로 띄울 때만(Select) |
| `StatePanel` | ✅ | 20:1076, 20:1250 | `icon`, `title`, `description`('\n'), `actions?`, `tone?: 'empty'\|'error'` | 아이콘 랩 40px(아이콘 18), 패딩 25. error=`role="alert"` |
| `Badge` | ✅ | 22:941 / 22:981 | `label`, `tone?: 'brand'\|'neutral'` | pill, 패딩 2·10, label-small. brand=1순위(흰 글자), neutral=tertiary 배경·secondary 글자 |
| `Logo` | ✅ | 13:775 | `className?` | 34px 검정 라운드 + 흰 심볼. 사이드바 로고·AI 아바타 공용 (Sidebar 에서 분리) |

> **칩은 별도 컴포넌트를 만들지 않는다.** 인기 키워드 칩 = `Button variant="outlined" size="sm"`, 필터 = `Select appearance="field" size="sm"`.
> **그래프 카드 = `PromptCard`** (Card/Prompt 와 구조 동일: "제목\n날짜 생성" + 아이콘).

### 레이아웃 — `src/components/layout/`
| 컴포넌트 | 상태 | Figma node | 비고 |
|---|---|---|---|
| `AppShell` | ✅ | 13:539 구조 | Sidebar + `<Outlet/>` + SystemControls. 라우터 레이아웃 요소 |
| `Sidebar` | ✅ | 13:784 | `items: SidebarNavItem[]`. 로고=홈 링크, 현재 경로 tertiary 배경. 모바일 하단 탭바 |
| `SystemControls` | ✅ | 13:560 | EngineStatus + ThemeToggle, 모바일은 라벨 숨김 |
| `Disclaimer` | ✅ | 13:559 | `text` — 페이지가 위치를 정함 |
| `PageHeading` | ✅ | 13:542 | `greeting?`, `name?`(그라데이션), `title`(그라데이션), `subtitle?` |
| `CardGrid` | ✅ | 13:550, 20:508 | 카드 4열(gap 12) → 1023px 이하 2열. 자식마다 `<li>` 자동 래핑 |
| `SectionHeader` | ✅ | 20:453, 20:499 | `title`(label-small secondary, `<h2>`), `action?`, `id?` |

### 상태 공유 — `src/context/`
| 이름 | 비고 |
|---|---|
| `EngineStatusContext` | `useEngineStatus()` → `{ status, setStatus, reconnecting, reconnect }`. AppShell 이 제공, 상단 EngineStatus 와 페이지(검색 오류 등)가 공유. `reconnect()` 는 `services/engineService.ts`(목업) 호출 |

### 입력 — `src/components/composer/`
| 컴포넌트 | 상태 | Figma node | 비고 |
|---|---|---|---|
| `Composer` | ✅ | 13:752 | 제어 컴포넌트(`value`/`onChange`), `ref.focus()`. 최대 1000자 카운터, Scope Select, 파일/이미지 첨부(칩으로 표시·취소), 빈 입력 시 전송 disabled, Enter 전송 / Shift+Enter 줄바꿈 / 한글 조합 중 Enter 무시. 모바일은 첨부 버튼 아이콘 전용 |

### 검색 — `src/components/search/`
| 컴포넌트 | 상태 | Figma node | 비고 |
|---|---|---|---|
| `SearchBar` | ✅ | 19:363 | `<form role="search">`. 카테고리 Select(field) + 검색 입력 + Main 버튼. 테두리 highlight-from: 빈 입력 1.5px / 포커스·값 있음 2px / Disabled 1px border-primary |
| `SearchResultItem` | ✅ | 19:364 | `icon`, `title`, `description`, `meta`, `onOpen`. 최소 높이 80, 열기 = Ghost S icon only |

> 검색 데이터는 `services/searchService.ts`(목업) 를 통해서만 조회한다. API 연동 시 서비스 구현만 교체.

### 채팅 — `src/components/chat/`
| 컴포넌트 | 상태 | Figma node | 비고 |
|---|---|---|---|
| `UserMessage` | ✅ | 22:923 | `text`. 오른쪽 정렬, tertiary 배경, 패딩 10·15, 반경 12, 최대 폭 85% |
| `AiMessage` | ✅ | 22:926 | `children`, `busy?`. Logo 34 + 답변(gap 10) |
| `TypingIndicator` | ✅ | (Figma 없음) | `label`. 점 3개 깜빡임 + tertiary 문구 — [임시 규칙] |
| `ChartCard` | ✅ | 22:938, 22:977~979 | `badge`, `primary?`, `title`, `reason`, `kpi?`, `children`. 패딩 15, gap 15. 모바일은 KPI 를 제목 아래로 |
| `BarChart` | ✅ | 22:949 | `data`, `max`, `step`, `highlightLast?`. **HTML/CSS**(좁아져도 글자 12px 유지), 1k=40px, 슬롯 최소 38px 미만이면 카드 안 가로 스크롤 |
| `DonutChart` | ✅ | 22:985 | `data`(%). **SVG** r35.2·두께 17.6, 12시부터 시계방향, 200×96 고정 |
| `LineChart` | ✅ | 22:1008 | `data`, `limit`, `limitLabel`. **SVG**, 한도 점선 `4 3`, 200×96 고정 |
| `HBarChart` | ✅ | 22:1026 | `data`, `max`. **HTML/CSS**, 라벨 40 · 트랙 114 · 값 38, 1위 brand |
| `ReportAnswer` | ✅ | 22:936 | `intro`, `charts`, `actionLabels`, `onAction('create'\|'reorder'\|'suggest')`, `disabled?`. 기본 그리드: 1순위 전체 폭 + 3열(태블릿 2열·마지막 전체 폭, 모바일 1열) |

> 차트 색은 `--chart-*` 토큰만 사용 (01-design-tokens). 모든 차트는 `role="img"` + 데이터 요약 `aria-label`.
> AI 답변은 `services/chatService.ts`(목업) 를 통해서만 받는다.
