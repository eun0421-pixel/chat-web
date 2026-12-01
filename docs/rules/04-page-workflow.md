# 규칙 04 — 페이지 작업 절차 · 폴더 구조

> Figma 메모(node 8:1219)의 방침: **메인 페이지 → 컴포넌트 → md → 서브 페이지** 순서로 규칙을 정하고, 새 페이지를 만들 때마다 md를 읽어 일정하게 만든다.

## 1. 폴더 구조

```
chat web/
├─ CLAUDE.md                  # 작업 진입점 — 규칙 문서 목록
├─ docs/
│  ├─ 00-prompt-*.md          # 프롬프트 기록
│  ├─ 01-research-*.md        # 조사 결과
│  ├─ decisions.md            # 결정 로그
│  └─ rules/                  # 디자인·구현 규칙 (매 작업 시 읽음)
├─ public/fonts/              # 웹폰트 (확보 시)
└─ src/
   ├─ main.tsx, App.tsx       # 라우터 설정
   ├─ styles/                 # tokens.css, typography.css, global.css
   ├─ assets/                 # logo.svg, icons/(Lucide 대체 시)
   ├─ components/
   │  ├─ ui/                  # 공통 UI (Button, PromptCard, Select, Menu, Chip …)
   │  ├─ layout/              # AppShell, Sidebar, SystemControls …
   │  ├─ composer/            # Composer
   │  ├─ search/              # SearchBar, SearchResultItem, FilterBar …
   │  └─ chat/                # UserMessage, AiMessage, ChartCard, charts/
   ├─ pages/                  # MainPage, SearchPage, ChatPage (페이지 = 조합만)
   ├─ data/                   # 목업 데이터 (*.mock.ts) · 앱 설정(app.ts)
   ├─ services/               # 데이터 조회 (현재 목업, API 연동 시 교체)
   ├─ context/                # 전역 상태 (EngineStatusContext)
   ├─ hooks/                  # 공용 훅
   └─ types/                  # 공용 타입
```

## 2. 라우트
| 경로 | 페이지 | Figma |
|---|---|---|
| `/` | MainPage | 13:539 |
| `/search` | SearchPage ✅ (상태: 기본·카테고리·결과·없음·오류) — 상세: [docs/pages/02-search.md](../pages/02-search.md) | 20:343 ~ 20:1146 |
| `/chat/:id` | ChatPage ✅ (차트: 기본 그리드안). `new`=메인에서 넘어온 질문, `demo`=Figma 예시 질문 — 상세: [docs/pages/03-chat.md](../pages/03-chat.md) | 22:865 |
| `/guide`, `/chats`, `/documents/:id`, `/graphs`, `/graphs/:id`, `/reports/new` | 디자인 없음 → 플레이스홀더 | — |

페이지별 매핑표·상태 규칙은 `docs/pages/NN-<page>.md` 에 기록한다 (절차 3단계).

## 3. 새 페이지 / 기능 작업 절차 (매번 동일)

1. **규칙 읽기**: `docs/rules/01~04` 전부 읽는다.
2. **디자인 조회**: 대상 Figma 프레임을 `get_design_context`(+스크린샷)로 조회.
3. **컴포넌트 매핑표 작성**: 화면 요소 → 기존 컴포넌트(02 문서) 대응. 없는 것만 신규 후보로 표시.
4. **신규 컴포넌트**: 만들고 `02-components.md` 목록에 추가. 새 토큰이 필요하면 `01-design-tokens.md`에 먼저 추가.
5. **페이지 조합**: `pages/`에서는 레이아웃과 컴포넌트 조합만. 스타일은 섹션 간격 정도로 최소화.
6. **데이터**: `data/*.mock.ts`의 목업으로 연결(API 연동 전).
7. **검증**: Figma 스크린샷과 1440 화면 비교 → 768·375 폭 확인 → 키보드 탐색 확인.
8. **기록**: 결정 사항은 `docs/decisions.md`에 날짜와 함께 추가.

## 4. 코드 규칙
- TypeScript strict. 컴포넌트는 함수형 + named export.
- 파일명: 컴포넌트 PascalCase, 훅 `useXxx.ts`, 목업 `xxx.mock.ts`.
- CSS Modules 클래스명 camelCase. 전역 CSS는 `styles/` 에만.
- 하드코딩 금지: 색·간격·폰트(→ 토큰), 화면 문구(→ props/목업).
- 외부 의존성 추가 시 `decisions.md`에 이유 기록. 기본 허용: `react-router-dom`, `lucide-react`.

## 5. 완료 체크리스트
- [ ] 토큰 외 직접값 없음
- [ ] 기존 컴포넌트 재사용, 신규 컴포넌트는 02 문서에 등록
- [ ] Desktop / Tablet / Mobile 깨짐 없음
- [ ] 아이콘 전용 버튼 `aria-label`, focus-visible 표시
- [ ] Figma 스크린샷 대비 수치 차이 없음 (차이는 사유 기록)
