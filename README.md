# chat web — AI 채팅·검색 웹

Figma 디자인을 React 18 + Vite + TypeScript 로 구현한 AI 어시스턴트 웹입니다.
데이터는 목업이며 API 연동 전 단계입니다.

**배포 사이트:** https://eun0421-pixel.github.io/chat-web/
(`main` 에 push 하면 GitHub Actions 가 빌드해 GitHub Pages 로 자동 배포 — `.github/workflows/deploy-pages.yml`)

## 화면
| 경로 | 화면 |
|---|---|
| `/` | 메인 — 인사말, 추천 질문, 질문 입력 |
| `/search` | 검색 — 기본 · 카테고리 · 결과 · 결과 없음 · 오류(`?mock=error`) |
| `/chat/demo` | 채팅 보고서 — 질문 → 차트 4종(막대·도넛·라인·가로 막대) 제안 |

배포 사이트에서는 경로 앞에 `/chat-web` 이 붙습니다 (예: `/chat-web/chat/demo`).

라이트/다크 테마, 데스크톱 · 태블릿(768) · 모바일(<768, 하단 탭바) 반응형을 지원합니다.

## 실행
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 타입 검사 + 빌드
```
> Windows PowerShell 에서 `npm` 실행이 차단되면 `npm.cmd run dev` 를 사용하세요.

## 구조
```
src/
  styles/       디자인 토큰(tokens.css) · 타이포 · 전역
  components/   ui · layout · composer · search · chat(차트 포함)
  pages/        MainPage · SearchPage · ChatPage · PlaceholderPage
  data/         화면 문구 · 목업 데이터
  services/     검색 · 채팅 · 엔진 상태 (목업, API 연동 시 교체)
docs/
  rules/        디자인 토큰 · 컴포넌트 · 레이아웃 · 작업 절차 규칙
  pages/        페이지별 컴포넌트 매핑
  decisions.md  결정 로그
  03-verification-report.md  Figma 대비 검증 결과 (Pass/Fail/Warning/Not tested)
```

## 기술
React 18.3 · Vite 5.4 · TypeScript 5.6 · React Router 6.28 · lucide-react · CSS Modules + CSS 변수 (차트 라이브러리 없음)
