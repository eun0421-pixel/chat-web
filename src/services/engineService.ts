/** 엔진 연결 확인 목업 지연 */
const MOCK_LATENCY_MS = 400;

/**
 * 분석 엔진 연결 확인 (목업). API 연동 시 헬스체크 호출로 교체한다.
 * @returns 연결 성공 여부
 */
export async function checkEngineConnection(): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  return true;
}
