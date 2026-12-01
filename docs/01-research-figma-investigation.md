# 조사 결과 — Figma 디자인 분석 (AI 채팅/검색 웹)

- 일시: 2026-12-01
- Figma 파일 키: [Figma 파일] (Page 1 단일 페이지)
- 프롬프트 기록: [00-prompt-figma-investigation.md](00-prompt-figma-investigation.md)
- 조사 방법: Figma MCP `get_metadata`(Page 1 전체), `get_variable_defs`(메인·검색·채팅·버튼), `get_design_context`(메인 13:539), 스크린샷(메인·검색결과·채팅·버튼 시트)
- 상태: **조사만 완료, 구현 코드 없음. 승인 대기.**

---

## 0. 화면 인벤토리

| 구분 | 프레임 이름 | Node ID | 비고 |
|---|---|---|---|
| 메인 | light/AImain | 13:539 | 인사말 + 추천 질문 카드 4개 + 입력창 |
| 검색 | light/Search/01 기본 | 20:343 | 검색바, 필터, 인기 키워드, 최근 그래프 |
| 검색 | light/Search/02 검색어 입력·카테고리 선택 | 20:535 | Category Menu 드롭다운 열림 |
| 검색 | light/Search/03 검색 결과 | 20:741 | 결과 24건, 정렬, 결과 더보기 |
| 검색 | light/Search/04 검색 결과 없음 | 20:952 | Empty State |
| 검색 | light/Search/05 오류 (엔진 연결 끊김) | 20:1146 | Error State, 엔진 상태 Disconnected |
| 채팅 | light/Chat/월별 크레딧 사용량 보고서 요청 | 22:865 | 차트 4개 (막대 1 + 하단 3열) |
| 채팅 | … · A 롤링(캐러셀) | 23:953 | 차트를 캐러셀로 |
| 채팅 | … · B 아코디언 | 23:1143 | 차트를 아코디언으로 |
| 메모 | 텍스트 노드 | 8:1219 | MD 규칙 운영 지침 (§3 참조) |

모든 화면은 **light 모드, 1440×1024 데스크톱** 한 가지뿐.

---

## 1. 레이아웃 · 그리드 · 컬러 · 폰트 · 간격 · 컴포넌트

### 1-1. 레이아웃
- 프레임: 1440 × 1024, 배경 `surface-neutral-primary #f4f6f9`
- **Sidebar**: 좌측 고정 76px, 흰 배경, 우측 border `#eaeaea`, 상단 패딩 25, 세로 간격 15. 로고(34px) + 네비 아이콘 버튼 3개(가이드·채팅 목록·검색). 하단에 숨김 레이어 `icon (숨김)`, `Avatar (숨김)` 존재.
- **Content 컬럼**: 폭 **756px**, x=380 → 사이드바 제외 영역(1364px)의 가로 중앙 정렬.
  - 상단 위치: 메인 245 / 검색 120 / 채팅 72 (화면별 상이)
- **System Controls**: 우상단(top 20, right 12) — 엔진 상태 + 테마 토글, gap 8
- **Disclaimer**: "AI가 부정확한 정보를 제공할 수 있습니다." 하단 중앙 (메인 top 790, 채팅 top 992). 검색 화면에선 숨김.
- 채팅 화면: Messages 영역(716) + 하단 Input(192) 구조, 입력창은 콘텐츠 하단.

### 1-2. 그리드
- Figma Layout Grid 정보는 확인되지 않음(메타데이터상 없음).
- 실제 사용 규칙: 756 컬럼 안에서 **4열 카드(180 × 112, gap 12)**, 채팅 하단 차트 **3열(약 229 × 232, gap 12)**.

### 1-3. 컬러 토큰 (Figma Variables)

| 토큰 | 값 | 용도 |
|---|---|---|
| surface-neutral-primary | #f4f6f9 | 페이지 배경 |
| surface-neutral-secondary | #ffffff | 카드·사이드바·입력창 |
| surface-neutral-tertiary | #f1f4f8 | Scope 칩, 보조 버튼 |
| surface-neutral-strong | #6a6e72 | 토글 등 |
| surface-neutral-inverse | #1a1a1a | 로고 배경 |
| surface-brand-primary | #5b3fe8 | 전송·메인 버튼, 강조 막대 |
| surface-success-primary | #2e7d51 | 엔진 연결 dot |
| foreground-neutral-primary | #1c1c1c | 본문 강조 |
| foreground-neutral-secondary | #6a6e72 | 일반 텍스트 |
| foreground-neutral-tertiary | #a2a4a7 | 보조·placeholder·카운터 |
| foreground-neutral-inverse | #ffffff | 반전 텍스트 |
| border-neutral-primary | #dae3ef | 카드·입력창 테두리 |
| border-neutral-secondary | #eaeaea | 사이드바 구분선 |
| border-neutral-strong | #c2cddd | 강조 테두리 / 차트 기본 막대 |
| icon-neutral-secondary / tertiary | #6a6e72 / #a2a4a7 | 아이콘 |
| icon-neutral-inverse / on-strong | #ffffff / #f1f4f8 | 반전 아이콘 |
| gradation-highlight | #a13d99 → #7042db | "홍길동님" 이름 그라데이션 텍스트 |
| gradation-heading | #121212 → #241c52(50%) → #5733eb | 헤드라인 그라데이션 텍스트 |

- 컬렉션 모드: **light 값만 확인**. Dark 모드 값 없음.
- 차트 색(도넛 4색, 라인, 가로 막대)은 일부 토큰 외 raw 값 가능성 있음 — 구현 전 노드별 확인 필요.
- Search/Bar Focused 상태: 보라~마젠타 그라데이션 테두리(스크린샷 기준).

### 1-4. 폰트 (Text Styles)

| 스타일 | 패밀리 | 굵기 | 크기 | 행간 | 자간 |
|---|---|---|---|---|---|
| Heading/H1 | Asta Sans | Bold 700 | 28 | 1.0 | 0 |
| Body/Medium | Asta Sans | Regular 400 | 14 | 1.5 | -0.28px |
| Body/Small | Asta Sans | Regular 400 | 13 | 1.4 | 0 |
| Label/Small | Asta Sans | Medium 500 | 12 | 1.5 | 0 |

- KPI 수치(예: 2,680)는 28 Bold 계열로 보임.
- **Asta Sans** 웹폰트 소스(Google Fonts 여부·라이선스·한글 글리프 포함 여부) 미확인.

### 1-5. 간격 · 반경 · 효과

| 종류 | 토큰 | 값 |
|---|---|---|
| Spacing | scale-05 / 10 / 15 / 20 / 25 | 5 / 10 / 15 / 20 / 25 |
| Radius | radius-container-medium | 12 (카드·입력창·로고) |
| Radius | radius-control-large | 14 |
| Radius | radius-control-full | 9999 (pill 버튼·칩) |
| Effect | Elevation/Raised/Small | drop-shadow 0 1 3 #00000038 |

- **토큰 미연결 raw 간격**: 카드 gap 12, Subtext 상단 16, 카드 영역 상단 26, 새로고침 18, 입력창 상단 34, System Controls gap 8, 헤딩 행 gap 10(px 직접값).
- 버튼 설명에 `Radius/Control/XLarge` 언급 → 변수 목록에 없음(불일치).

### 1-6. 컴포넌트 (Figma 로컬 컴포넌트)

| 컴포넌트 | Node | Variant / 속성 |
|---|---|---|
| Button | 13:609 | Type: Main·Alternative·Outlined·Ghost / Size: Medium(32)·Small(28) / State: Default·Disabled / Icon only: T·F (32종) |
| Card/Prompt | 13:738 | State: Default·Disabled (180×112) |
| Status/Engine | 13:745 | Connected·Disconnected |
| Field/Composer | 13:752 | Default·Disabled (756×158) — placeholder, Scope 선택, 파일/이미지 첨부, 0/1000 카운터, 전송 |
| Field/Select | 13:817 | Size: M·S / State: Default·Open·Disabled / Value: Placeholder·Selected |
| Menu/List | 13:790 | Size: Medium·Small (176 폭) |
| Toggle (테마) | 13:804 | Mode: Light·Dark / State: Default·Disabled (60×28) |
| Search/Bar | 19:363 | Default·Focused·Disabled (756×56) |
| Search/Result Item | 19:364 | 756×80 단일 |
| Sidebar / Logo | 13:784 / 13:775 | 단일 |
| Icons | 13:568~13:606, 13:799, 13:802 | 아래 §2-1 |

- **컴포넌트화 안 된 반복 요소**: Filter 칩, 인기 키워드 칩, Graph Card, Sort, AI Avatar, User Message 버블, 차트 카드(막대·도넛·라인·가로막대), 캐러셀 컨트롤, 아코디언 행, Empty/Error 패널 → 코드에서 컴포넌트로 정의 필요.

---

## 2. 이미지 · 아이콘 · 인터랙션 · 반응형

### 2-1. 이미지 / 아이콘
- **래스터 이미지 없음.** 모든 시각 자산은 벡터(SVG).
- 아이콘(14×14, stroke 1, Lucide 계열 이름): arrow-right, chevron-down, refresh-cw, circle-plus, image, layers, search, book-open, message-square, activity, file-text, trending-up, shield-check
- 테마 아이콘(16×16): sun, moon
- 로고: 검정 라운드 박스(34px) 안 흰 심볼 벡터
- 토글은 Figma에서 **단일 SVG로 export**됨 → 코드에선 인터랙티브 컴포넌트로 재구성 필요
- 엔진 상태 dot(7px)
- 아이콘 이름이 Lucide와 일치 → `lucide` 아이콘 라이브러리로 대체 가능성 높음(형태 일치 여부 확인 필요). Figma 자산 다운로드 URL은 7일 후 만료.

### 2-2. 인터랙션 (화면/변형에서 추론, 프로토타입 연결은 미확인)

| 영역 | 인터랙션 |
|---|---|
| 메인 | 추천 질문 카드 클릭 → 질문 입력/전송, "추천 질문 새로고침" |
| 입력창 | 텍스트 입력(최대 1000자 카운터), Scope(전체 도메인) 드롭다운, 파일/이미지 첨부, 전송 버튼, Disabled 상태 |
| 시스템 | 테마 토글(Light/Dark), 엔진 상태 Connected/Disconnected |
| 사이드바 | 가이드 / 채팅 목록 / 검색 이동 |
| 검색 | 카테고리 메뉴(설비 데이터 등), 키워드 입력·검색 버튼, 필터(기간·유형) 선택, 필터 초기화, 인기 키워드 칩, 최근 그래프 '전체 보기', 정렬(정확도순), 결과 항목 클릭, 결과 더보기 |
| 검색 상태 | 결과 없음 → 필터 초기화/전체 도메인에서 검색, 오류 → 다시 시도/홈으로 |
| 채팅 | 사용자 메시지 버블, AI 답변(차트 4개, KPI), 액션 버튼 3개(이 순서로 보고서 만들기 / 그래프 순서 바꾸기 / 다른 그래프 제안) |
| 채팅 변형 A | 캐러셀: 이전/다음, 페이지 dot(active 18px), "1/4 · 다음: ..." 정보 |
| 채팅 변형 B | 아코디언: 1개 펼침 + 3개 접힘, 펼치기/접기 버튼 |

- 정의된 상태는 **Default / Disabled (+ Search Focused, Select Open)** 뿐. Hover · Pressed · Focus-visible · Loading(답변 생성 중/스트리밍) 상태 디자인 없음.
- 애니메이션/모션 명세 없음.

### 2-3. 반응형
- 1440 데스크톱 1종만 존재. 태블릿·모바일 디자인, 브레이크포인트, 사이드바 축소 규칙 **없음**.
- 콘텐츠 폭 756 고정 → 좁은 화면에서 카드 4열·차트 3열 재배치 규칙 필요.

---

## 3. 기술 스택 · 폴더 구조 · 기존 MD 규칙 · 재사용 코드

| 항목 | 확인 결과 |
|---|---|
| 로컬 작업 폴더 | `프로젝트 폴더(chat web)` — **비어 있음**(숨김 파일 포함 0개, git 아님) |
| 기술 스택 | 정해진 것 없음. package.json 등 설정 파일 없음 |
| 폴더 구조 | 없음 (이번 조사로 `docs/` 만 생성) |
| 기존 MD 규칙 | 로컬 CLAUDE.md / 규칙 MD 없음. 전역 `~/.claude/CLAUDE.md` 없음 |
| Figma 내 규칙 메모 (8:1219) | "대표화면 2~3가지를 만들어 **메인 페이지 → 컴포넌트 → md → 서브 페이지** 순서로 규칙을 정하고, 새 페이지를 만들 때마다 md 파일을 읽게 해서 일정하게 만든다. 디자인 완료 후 Claude Code로 웹 구현." |
| 재사용 코드 | 없음. Figma Code Connect 매핑 없음. 연결된 Figma 라이브러리 없음(로컬 컴포넌트만) |
| Figma 출력 참고 코드 | React + Tailwind 형식(참고용일 뿐, 스택 결정 아님) |

→ Figma 메모의 의도대로, 구현 전에 **디자인 규칙 MD(토큰·컴포넌트·레이아웃 규칙)** 를 먼저 만들고 이후 모든 페이지 작업에서 이를 읽도록 하는 구조가 필요.

---

## 4. 확인된 사실 · 누락 정보 · 위험요소

### 4-1. 확인된 사실

| # | 항목 | 내용 |
|---|---|---|
| F1 | 화면 | 메인 1 + 검색 5상태 + 채팅 3변형 = 9개 화면, 모두 light 1440×1024 |
| F2 | 레이아웃 | 사이드바 76 고정 + 중앙 756 컬럼 + 우상단 시스템 컨트롤 |
| F3 | 컬러 토큰 | semantic 토큰 약 22개 + 그라데이션 2종 (light 값) |
| F4 | 타이포 | Asta Sans, 텍스트 스타일 4종 (H1 28 / Body 14·13 / Label 12) |
| F5 | 간격·반경 | spacing 5단계(5~25), radius 12·14·9999, 그림자 1종 |
| F6 | 컴포넌트 | Button 32종, Card, Status, Composer, Select, Menu, Toggle, Search Bar/Result 등 |
| F7 | 자산 | 래스터 이미지 없음, Lucide 계열 아이콘 15개 + 로고 SVG |
| F8 | 로컬 | 폴더 비어 있음, 스택·규칙·재사용 코드 없음 |
| F9 | 규칙 의도 | Figma 메모: 메인→컴포넌트→md→서브페이지 순, 매 페이지 작업 시 md 참조 |

### 4-2. 누락 정보 (결정 필요)

| # | 항목 | 필요한 결정 |
|---|---|---|
| M1 | 기술 스택 | 프레임워크(React/Next.js/Vue/순수 HTML), 스타일링(CSS 변수/Tailwind/CSS Modules), TS 여부 |
| M2 | 다크 모드 | 토글은 있으나 dark 토큰·화면 없음 — 구현 범위 포함 여부, 색 정의 주체 |
| M3 | 반응형 | 브레이크포인트, 태블릿/모바일 레이아웃, 사이드바 동작 |
| M4 | 상호작용 상태 | Hover/Pressed/Focus/Loading/스트리밍 상태 디자인 |
| M5 | 채팅 차트 레이아웃 | 기본(그리드) / A 캐러셀 / B 아코디언 중 채택안 |
| M6 | 데이터·백엔드 | AI 응답 API, 검색 API, 엔진 상태 체크, 파일 업로드 — 실제 연동 vs 목업 |
| M7 | 폰트 | Asta Sans 웹폰트 소스·라이선스·한글 지원, 대체 폰트 |
| M8 | 차트 | 라이브러리 사용 여부(직접 SVG vs Chart.js/Recharts 등), 차트 색 토큰화 |
| M9 | 라우팅 | 메인/검색/채팅 URL 구조, 가이드·채팅 목록 화면(디자인 없음) |
| M10 | 숨김 요소 | 사이드바 하단 icon·Avatar(숨김) — 프로필/설정 기능 계획 여부 |
| M11 | 사용자명 | "홍길동님" 하드코딩 vs 로그인 사용자 데이터 |
| M12 | 접근성 | 대비·키보드 탐색·aria 요구 수준 |

### 4-3. 위험요소

| # | 위험 | 영향 | 대응 제안 |
|---|---|---|---|
| R1 | 다크 모드 토큰 부재 | 토글 구현 시 임의 색 → 디자인 불일치 | 1차는 light만 구현, 토글은 UI만 / 또는 dark 토큰 디자인 요청 |
| R2 | 반응형 디자인 부재 | 모바일에서 깨짐, 임의 판단 증가 | 최소 브레이크포인트 규칙을 MD에 먼저 합의 |
| R3 | raw 값 혼재(간격 8·12·16·18·26·34, 흰색 #FFF 미연결) | 토큰 일관성 저하 | 코드 토큰에 보조 스케일 추가하거나 가장 가까운 토큰으로 매핑 결정 |
| R4 | 컴포넌트 설명 불일치 (Button "3종" vs 실제 4종 Ghost 포함, 모든 variant 설명이 Main 기준 복붙, 없는 Radius/Control/XLarge 언급) | 오해 구현 | 실제 variant 시각값 기준으로 구현, 설명은 참고만 |
| R5 | 비컴포넌트 반복 요소 다수 (칩, 차트 카드, 버블 등) | 화면별 중복 코드 | 코드 컴포넌트 목록을 MD 규칙에 사전 정의 |
| R6 | Asta Sans 웹폰트 확보 불확실 | 폰트 대체 시 레이아웃 폭 변동 | 폰트 소스 확인 후 fallback 지정 |
| R7 | Figma 자산 URL 7일 만료 | 나중에 자산 다운로드 불가 | 구현 착수 시 즉시 로컬 저장 또는 Lucide 대체 |
| R8 | Hover/Focus/Loading 상태 없음 | 사용성·접근성 저하, 임의 디자인 | 토큰 기반 기본 규칙(예: 투명도/테두리 변화) 합의 |
| R9 | 백엔드 미정 | 기능 범위 불확실 | 1차는 목업 데이터로 UI 구현 후 연동 |
| R10 | 채팅 3변형 중 미결정 | 재작업 | 구현 전 채택안 확정 |
| R11 | 토글이 단일 SVG 이미지 | 그대로 쓰면 동작 불가 | 코드 컴포넌트로 재구현 |

---

## 5. 다음 단계 제안 (승인 후 진행)

1. 누락 정보 M1(스택)·M2(다크)·M3(반응형)·M5(채팅 변형) 결정
2. Figma 메모 규칙에 따라 `docs/rules/` 에 디자인 규칙 MD 작성 (토큰 · 컴포넌트 · 레이아웃 · 페이지 작업 절차) + 프로젝트 `CLAUDE.md`에서 해당 MD를 매 작업 시 읽도록 명시
3. 토큰(CSS 변수) → 공통 컴포넌트 → 메인 페이지 → 서브 페이지(검색·채팅) 순으로 구현
