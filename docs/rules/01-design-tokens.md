# 규칙 01 — 디자인 토큰

> 출처: Figma [Figma 파일] Variables / Text Styles / Effect Styles (2026-12-01 조회)
> 코드 위치: `src/styles/tokens.css` (CSS 변수), 이 문서가 단일 기준이다.

## 원칙
1. 색·간격·반경·폰트·그림자는 **반드시 CSS 변수로만** 사용한다. 컴포넌트 CSS에 hex·px 직접값 금지(예외: 1px 테두리 두께, 아이콘 크기 14/16).
2. 변수 이름은 Figma 변수 이름을 그대로 따른다 (`--surface-neutral-primary` 등).
3. Figma에 없는 값이 필요하면 **이 문서에 먼저 추가**하고 `[보조]` 표시 후 사용한다.
4. 테마: 색 변수는 `:root[data-theme="light"], :root` 에 정의하고, 다크는 `:root[data-theme="dark"]` 블록에서 **같은 이름을 재정의**한다(아래 표의 "다크" 열). 컴포넌트에서 테마 분기 코드 금지. 다크 값은 Figma에 아직 없음 → `[다크 — 코드 선행]`, Figma 반영 시 이 표를 기준으로 한다.
5. `*-inverse` 아이콘·글자는 브랜드 면 위에서도 쓰이므로 다크에서 뒤집지 않는다(흰색 유지).

## 1. 컬러

| CSS 변수 | 라이트 | 다크 | 용도 |
|---|---|---|---|
| `--surface-neutral-primary` | #f4f6f9 | #0f1115 | 페이지 배경 |
| `--surface-neutral-secondary` | #ffffff | #181b21 | 카드·사이드바·입력창 배경 |
| `--surface-neutral-tertiary` | #f1f4f8 | #222630 | 보조 버튼·칩·Scope 배경 |
| `--surface-neutral-strong` | #6a6e72 | #5b6068 | 토글 트랙 등 강한 면 |
| `--surface-neutral-strong-inverse` | #2b3444 | #3b4558 | 테마 토글 Dark 트랙 (Figma 13:811) |
| `--surface-neutral-inverse` | #1a1a1a | #2a2f38 | 로고 배경 |
| `--surface-brand-primary` | #5b3fe8 | #6b52f0 | Main 버튼·전송·강조 데이터 |
| `--surface-success-primary` | #2e7d51 | #3fae73 | 엔진 연결 dot |
| `--foreground-neutral-primary` | #1c1c1c | #eceef2 | 제목·강조 텍스트 |
| `--foreground-neutral-secondary` | #6a6e72 | #a3a8b0 | 일반 텍스트 |
| `--foreground-neutral-tertiary` | #a2a4a7 | #757b84 | 보조·placeholder·비활성 텍스트 |
| `--foreground-neutral-inverse` | #ffffff | #ffffff | 브랜드 면 위 텍스트 |
| `--border-neutral-primary` | #dae3ef | #2c323c | 카드·입력창 테두리 |
| `--border-neutral-secondary` | #eaeaea | #23272e | 사이드바 구분선 |
| `--border-neutral-strong` | #c2cddd | #3a4150 | 강조 테두리, 차트 기본 막대 |
| `--icon-neutral-secondary` | #6a6e72 | #a3a8b0 | 기본 아이콘 |
| `--icon-neutral-tertiary` | #a2a4a7 | #757b84 | 비활성 아이콘 |
| `--icon-neutral-inverse` | #ffffff | #ffffff | 브랜드 면 위 아이콘 |
| `--icon-neutral-on-strong` | #f1f4f8 | #f1f4f8 | strong 면 위 아이콘 |

다크 대비(WCAG, 카드 #181b21 기준): 글자 primary 14.85 · secondary 7.22 · tertiary 4.04, 브랜드 위 흰 글자 5.13.

### 그라데이션 (텍스트 전용, `background-clip: text`)
| CSS 변수 | 라이트 | 다크 | 용도 |
|---|---|---|---|
| `--gradient-highlight` | `#a13d99 → #7042db` | `#d77fcc → #a690ff` | 사용자 이름 강조 |
| `--gradient-heading` | `#121212 → #241c52 50% → #5733eb` | `#f4f6f9 → #c9c0ff 50% → #a08bff` | 페이지 헤드라인 |

구성 변수도 함께 둔다: `--foreground-primary-gradation-highlight-from/to`, `--foreground-primary-gradation-heading-from/via/to`. 다크에서는 구성 변수만 재정의한다.

### 상태 색 [보조 — Figma 미정의, 임시 규칙]
| CSS 변수 | 값 | 용도 |
|---|---|---|
| `--focus-ring` | `0 0 0 2px var(--surface-brand-primary)` | 키보드 포커스 (다크는 brand 따라감) |

- 엔진 연결 끊김 dot은 Figma(13:749) 기준 `--icon-neutral-tertiary`(#a2a4a7) — 별도 위험 색 없음.

### 차트 색 [보조 — Figma 22:938~22:1026 실측 확정, 2026-12-01]
새 hex 없이 **기존 토큰을 참조**하므로 다크 모드도 자동으로 따라간다.

| CSS 변수 | 참조 | 라이트 값 | 용도 |
|---|---|---|---|
| `--chart-highlight` | `--surface-brand-primary` | #5b3fe8 | 최신 막대, 라인·점, 1위 가로 막대 |
| `--chart-base` | `--border-neutral-strong` | #c2cddd | 일반 막대 |
| `--chart-grid` | `--border-neutral-secondary` | #eaeaea | 격자·축 |
| `--chart-track` | `--surface-neutral-tertiary` | #f1f4f8 | 가로 막대 트랙 |
| `--chart-limit` | `--foreground-neutral-tertiary` | #a2a4a7 | 한도 점선 |
| `--chart-series-1` | `--surface-brand-primary` | #5b3fe8 | 도넛 1 |
| `--chart-series-2` | `--foreground-primary-gradation-heading-via` | #241c52 | 도넛 2 |
| `--chart-series-3` | `--foreground-primary-gradation-highlight-from` | #a13d99 | 도넛 3 |
| `--chart-series-4` | `--surface-neutral-tertiary` | #f1f4f8 | 도넛 4(기타) |

## 2. 타이포그래피

폰트 스택: `"Asta Sans", "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif`
- Asta Sans: **Google Fonts 제공 확인(400/500/700, 한글 포함)** → `index.html`에서 로드. 로드 실패 시 Pretendard 등으로 대체.

| 클래스 / 변수 접두 | 굵기 | 크기 | 행간 | 자간 | 용도 |
|---|---|---|---|---|---|
| `heading-h1` | 700 | 28px | 1.0 | 0 | 페이지 헤드라인, KPI 수치 |
| `body-medium` | 400 | 14px | 1.5 | -0.28px | 본문, 입력, 버튼(M) |
| `body-small` | 400 | 13px | 1.4 | 0 | 버튼(S), 보조 본문 |
| `label-small` | 500 | 12px | 1.5 | 0 | 카드 문구, 상태, 배지, 면책 문구 |

- 텍스트 스타일은 `src/styles/typography.css` 의 유틸 클래스(`.t-heading-h1` 등)로 제공하고, 임의 font-size 금지.

## 3. 간격

| CSS 변수 | 값 | 출처 |
|---|---|---|
| `--spacing-scale-05` | 5px | Figma |
| `--spacing-scale-10` | 10px | Figma |
| `--spacing-scale-15` | 15px | Figma |
| `--spacing-scale-20` | 20px | Figma |
| `--spacing-scale-25` | 25px | Figma |
| `--spacing-extra-08` | 8px | [보조] System Controls gap |
| `--spacing-extra-12` | 12px | [보조] 카드·차트 그리드 gap |
| `--spacing-extra-16` | 16px | [보조] 헤딩→서브텍스트, 차트 카드 패딩 |

레이아웃 상수 [보조]: `--sidebar-width: 76px`, `--content-max-width: 756px`.

섹션 간 세로 간격(18·26·34 등 Figma raw 값)은 컴포넌트가 아닌 **페이지 레이아웃 CSS에서만** 사용하며, 페이지 CSS 상단에 상수로 모아 주석으로 출처 node를 적는다.

## 4. 반경 · 그림자

| CSS 변수 | 값 | 용도 |
|---|---|---|
| `--radius-container-medium` | 12px | 카드, 입력창, 패널, 로고 |
| `--radius-control-large` | 14px | 검색바 등 큰 컨트롤 |
| `--radius-control-full` | 9999px | pill 버튼, 칩, 토글 |
| `--elevation-raised-small` | `0 1px 3px #00000038` (다크 `#00000099`) | 떠 있는 요소(메뉴, 드롭다운) |

## 5. 모션 [보조 — Figma 미정의]
`--duration-fast: 120ms`, `--duration-base: 200ms`, `--easing-standard: cubic-bezier(.2,0,0,1)`. `prefers-reduced-motion: reduce` 이면 전환 제거.
