import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { EngineStatusValue } from '@/components/ui/EngineStatus';
import { checkEngineConnection } from '@/services/engineService';

type EngineStatusContextValue = {
  status: EngineStatusValue;
  setStatus: (status: EngineStatusValue) => void;
  /** 재연결 시도 중 여부 */
  reconnecting: boolean;
  /** 엔진 재연결 시도 (decisions D-2) */
  reconnect: () => Promise<void>;
};

const EngineStatusContext = createContext<EngineStatusContextValue | null>(null);

/** 분석 엔진 연결 상태 — 상단 SystemControls 와 각 페이지(검색 오류 등)가 공유 */
export function EngineStatusProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<EngineStatusValue>('connected');
  const [reconnecting, setReconnecting] = useState(false);

  const reconnect = useCallback(async () => {
    setReconnecting(true);
    try {
      const ok = await checkEngineConnection();
      setStatus(ok ? 'connected' : 'disconnected');
    } catch {
      setStatus('disconnected');
    } finally {
      setReconnecting(false);
    }
  }, []);

  const value = useMemo(
    () => ({ status, setStatus, reconnecting, reconnect }),
    [status, reconnecting, reconnect],
  );
  return <EngineStatusContext.Provider value={value}>{children}</EngineStatusContext.Provider>;
}

export function useEngineStatus() {
  const ctx = useContext(EngineStatusContext);
  if (!ctx) throw new Error('useEngineStatus must be used within EngineStatusProvider');
  return ctx;
}
