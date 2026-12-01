# 페이지 — 검색 (`/search`)

Figma: Search Page 섹션 20:342 — 01 기본(20:343) · 02 카테고리 선택(20:535) · 03 결과(20:741) · 04 결과 없음(20:952) · 05 오류(20:1146)

## 컴포넌트 매핑표

| 화면 요소 | Figma | 컴포넌트 | 구분 |
|---|---|---|---|
| 앱 셸·사이드바·상단 컨트롤 | 공통 | `AppShell` | 재사용 |
| 제목 "무엇을 찾고 계신가요?" + 부제 | 20:346, 20:351 | `PageHeading` (greeting 없음) | 재사용 |
| 검색바 | 19:363 | `SearchBar` | **신규** |
| 검색바 카테고리 | 19:363 › Category (Field/Select M) | `Select` `appearance="field"` | **확장** (field 모양 추가) |
| 검색 버튼 | Button/Main M | `Button` | 재사용 |
| 기간·유형 필터 | 20:425 (Field/Select S) | `Select` field + `label` 접두("기간: …") | 확장 |
| 필터 초기화 | Ghost S + refresh-cw | `Button` | 재사용 |
| 인기 키워드 칩 | Outlined S ("1  설비 온도 이상") | `Button` variant outlined | 재사용 (별도 Chip 불필요) |
| 섹션 제목 + 전체 보기 | 20:499 | `SectionHeader` | **신규** |
| 최근 그래프 카드 | 20:509 (Card/Prompt 구조) | `PromptCard` | 재사용 |
| 카드 4열 그리드 | 20:508 | `CardGrid` | **신규** (메인과 공유) |
| 결과 요약 + 정렬 | 20:854 | `ResultSummary` 마크업 + `Select` field S | 페이지 내부 |
| 결과 항목 | 19:364 | `SearchResultItem` | **신규** |
| 결과 더보기 | Outlined S + chevron-down | `Button` | 재사용 |
| 결과 없음 / 오류 패널 | 20:1076, 20:1250 | `StatePanel` | **신규** |
| 엔진 연결 끊김 | Status/Engine Disconnected | `EngineStatus` + `EngineStatusContext` | 재사용 + 상태 공유 |

## 상태 규칙
| 상태 | 조건 | 표시 |
|---|---|---|
| 기본 | 검색어 없음 | 필터 + 인기 키워드 + 최근 그래프 |
| 결과 | 검색 결과 ≥ 1 | 필터 + 요약/정렬 + 결과 4개씩 + 더보기 |
| 결과 없음 | 결과 0 | 필터 + 요약 + 빈 패널(필터 초기화 / 전체 도메인에서 검색) + "이런 키워드는 어떠세요?" |
| 오류 | 엔진 연결 실패 | 검색바·필터 Disabled, 필터 초기화 숨김, 오류 패널(다시 시도 / 홈으로), 엔진 상태 끊김 |

- 검색바 테두리: 빈 입력 1.5px, 입력값 있음/포커스 2px (highlight-from), Disabled 1px border-primary.
- 검색 조건은 URL 쿼리(`q`, `category`, `period`, `type`, `sort`)로 유지.
- 오류 상태 확인용: `/search?q=설비&mock=error` (목업 서비스가 실패를 반환). "다시 시도" 시 `mock` 제거 후 재검색.

## 섹션 간격 (Figma raw)
Subtext pt 16 · Search Bar pt 25 · Filters pt 10 · Popular/Recent/Summary/State pt 25 · 섹션 제목→내용 gap 10 · Result List pt 10, gap 10 · More pt 20
