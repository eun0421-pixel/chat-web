import type { ReportChart } from '@/types/chat';

/* ───────── 화면 문구 ───────── */
export const CHAT_COPY = {
  placeholder: '무엇이든 물어보세요....',
  typing: '답변을 작성하고 있어요…',
  empty: '질문을 입력하면 AI 가 답변과 함께 보고서용 그래프를 제안해요.',
  reorderPrompt: '그래프 순서를 바꿔줘: ',
  suggestPrompt: '다른 그래프를 제안해줘',
  actions: {
    create: '이 순서로 보고서 만들기',
    reorder: '그래프 순서 바꾸기',
    suggest: '다른 그래프 제안',
  },
};

/* ───────── 목업 보고서 답변 (Figma 22:936) ───────── */
export const REPORT_INTRO =
  '6월~11월 크레딧 사용 데이터를 바탕으로 보고서에 넣을 그래프 4가지를 제안드려요. 보고서에서 중요한 순서대로 정렬했어요.';

export const REPORT_CHARTS: ReportChart[] = [
  {
    id: 'monthly',
    typeLabel: '막대 그래프',
    title: '월별 크레딧 사용량 추이',
    reason: '보고서의 핵심 지표예요. 6개월간 사용량 흐름과 증가 추세를 한눈에 보여줘 첫 장에 두는 것을 추천해요.',
    kpi: { label: '11월 사용량', value: '2,680', delta: '전월 대비 +16%' },
    chart: {
      kind: 'bar',
      max: 3000,
      step: 1000,
      data: [
        { label: '6월', value: 1240 },
        { label: '7월', value: 1580 },
        { label: '8월', value: 1420 },
        { label: '9월', value: 1960 },
        { label: '10월', value: 2310 },
        { label: '11월', value: 2680 },
      ],
    },
  },
  {
    id: 'feature',
    typeLabel: '도넛 차트',
    title: '기능별 크레딧 사용 비중',
    reason: '어디에 크레딧이 쓰이는지 보여줘 절감 포인트를 찾기 좋아요.',
    chart: {
      kind: 'donut',
      data: [
        { label: '리포트 생성', value: 42 },
        { label: '데이터 분석', value: 28 },
        { label: '그래프 생성', value: 18 },
        { label: '기타', value: 12 },
      ],
    },
  },
  {
    id: 'cumulative',
    typeLabel: '라인 차트',
    title: '11월 누적 사용량 vs 월 한도',
    reason: '한도 소진 시점을 예측해 추가 구매 여부를 판단할 수 있어요.',
    chart: {
      kind: 'line',
      limit: 3000,
      limitLabel: '한도 3,000',
      // Figma 점 좌표(y 61.95 / 46.31 / 29.53 / 15.25)를 한도 3,000 기준으로 환산
      data: [
        { label: '1주', value: 620 },
        { label: '2주', value: 1310 },
        { label: '3주', value: 2050 },
        { label: '4주', value: 2680 },
      ],
    },
  },
  {
    id: 'team',
    typeLabel: '가로 막대',
    title: '팀별 크레딧 사용량 Top 4',
    reason: '팀별 사용 편차를 비교해 예산 배분 근거로 쓸 수 있어요.',
    chart: {
      kind: 'hbar',
      max: 1000,
      data: [
        { label: '생산팀', value: 980 },
        { label: '품질팀', value: 720 },
        { label: '설비팀', value: 560 },
        { label: '안전팀', value: 420 },
      ],
    },
  },
];

/** 첫 질문 예시 (Figma 22:925) — 메인에서 들어오지 않고 /chat/demo 로 열 때 */
export const DEMO_QUESTION = '지난 6개월 월별 크레딧 사용량 보고서 만들어줘. 어떤 그래프를 넣으면 좋을지도 추천해줘.';
