import { EngineStatus, type EngineStatusValue } from '@/components/ui/EngineStatus';
import { ThemeToggle, type ThemeMode } from '@/components/ui/ThemeToggle';
import { MOBILE_QUERY, useMediaQuery } from '@/hooks/useMediaQuery';
import styles from './SystemControls.module.css';

type SystemControlsProps = {
  engineStatus: EngineStatusValue;
  engineLabel: string;
  /** 연결 끊김 시 재연결 (D-2) */
  onReconnect?: () => void;
  reconnecting?: boolean;
  reconnectLabel?: string;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
};

/** Figma: System Controls (13:560) — 우상단 엔진 상태 + 테마 토글 */
export function SystemControls({
  engineStatus,
  engineLabel,
  onReconnect,
  reconnecting,
  reconnectLabel,
  themeMode,
  onThemeChange,
}: SystemControlsProps) {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  return (
    <div className={styles.controls}>
      <EngineStatus
        status={engineStatus}
        label={engineLabel}
        hideLabel={isMobile}
        onReconnect={onReconnect}
        reconnecting={reconnecting}
        reconnectLabel={reconnectLabel}
      />
      <ThemeToggle mode={themeMode} onChange={onThemeChange} />
    </div>
  );
}
