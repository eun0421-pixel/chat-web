# chat web — AI 채팅·검색 웹

Figma [Figma 파일] 디자인을 React + Vite + TypeScript로 구현하는 프로젝트.

## 실행
- 개발 서버: `npm.cmd run dev` → http://localhost:5173
  (Windows PowerShell 기본 실행 정책이 `npm.ps1` 을 막으므로 `npm` 대신 `npm.cmd` 사용)
- 빌드·타입검사: `npm.cmd run build`
- 검색 오류 상태 확인: `/search?q=설비&mock=error`

## 작업 전 반드시 읽을 것 (매 작업, 매 새 페이지마다)
1. [docs/rules/01-design-tokens.md](docs/rules/01-design-tokens.md) — 색·폰트·간격·반경 토큰
2. [docs/rules/02-components.md](docs/rules/02-components.md) — 컴포넌트 목록·상태 규칙·아이콘
3. [docs/rules/03-layout-responsive.md](docs/rules/03-layout-responsive.md) — 앱 셸·그리드·브레이크포인트
4. [docs/rules/04-page-workflow.md](docs/rules/04-page-workflow.md) — 폴더 구조·작업 절차·체크리스트
5. [docs/decisions.md](docs/decisions.md) — 확정된 결정
6. [docs/03-verification-report.md](docs/03-verification-report.md) — 최근 검증 결과·판정 기준 (새 페이지도 같은 기준으로 검증)

## 핵심 규칙 요약
- 토큰(CSS 변수) 외 색·간격·폰트 직접값 금지.
- 기존 컴포넌트 먼저 재사용. 새 컴포넌트·토큰은 규칙 문서에 먼저 등록.
- 구현 순서: 토큰 → 공통 컴포넌트 → 메인 페이지 → 서브 페이지(검색 → 채팅).
- 1차 범위: 라이트 모드, 목업 데이터, 3단계 반응형.
- 규칙과 다르게 해야 하면 구현 전에 사용자에게 묻고 `docs/decisions.md`에 기록.
