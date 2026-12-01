import { cx } from '@/lib/cx';
import styles from './EngineStatus.module.css';

export type EngineStatusValue = 'connected' | 'disconnected';

type EngineStatusProps = {
  status: EngineStatusValue;
  label: string;
  /** 모바일 등에서 라벨을 시각적으로 숨김(스크린리더에는 유지) */
  hideLabel?: boolean;
  /** 연결 끊김일 때 누르면 재연결 (decisions D-2). 주면 버튼으로 렌더링 */
  onReconnect?: () => void;
  /** 재연결 중 (버튼 비활성) */
  reconnecting?: boolean;
  /** 재연결 버튼 접근성 이름 */
  reconnectLabel?: string;
  className?: string;
};

/** Figma: Status/Engine (13:745) — Connected / Disconnected */
export function EngineStatus({
  status,
  label,
  hideLabel,
  onReconnect,
  reconnecting,
  reconnectLabel,
  className,
}: EngineStatusProps) {
  const content = (
    <>
      <span className={cx(styles.dot, styles[status])} aria-hidden="true" />
      <span className={cx('t-label-small', styles.label, hideLabel && 'sr-only')}>{label}</span>
    </>
  );

  if (status === 'disconnected' && onReconnect) {
    return (
      <div className={cx(styles.wrapper, className)} role="status">
        <button
          type="button"
          className={cx(styles.status, styles.reconnect)}
          onClick={onReconnect}
          disabled={reconnecting}
          aria-label={reconnectLabel ? `${label}. ${reconnectLabel}` : undefined}
          title={reconnectLabel}
        >
          {content}
        </button>
      </div>
    );
  }

  return (
    <div className={cx(styles.status, className)} role="status">
      {content}
    </div>
  );
}
