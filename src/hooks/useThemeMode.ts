import { useEffect, useState } from 'react';
import type { ThemeMode } from '@/components/ui/ThemeToggle';

const STORAGE_KEY = 'chat-web:theme';

function readStored(): ThemeMode {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/**
 * 테마 상태. <html data-theme> 를 바꾸면 tokens.css 의 다크 블록이 색을 재정의한다.
 * 첫 페인트 전 적용은 index.html 인라인 스크립트가 담당한다(같은 STORAGE_KEY).
 */
export function useThemeMode() {
  const [mode, setMode] = useState<ThemeMode>(readStored);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      /* 저장 불가 환경은 무시 */
    }
  }, [mode]);

  return [mode, setMode] as const;
}
