import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/cx';
import styles from './StatePanel.module.css';

type StatePanelProps = {
  icon: LucideIcon;
  title: string;
  /** 줄바꿈은 '\n' */
  description: string;
  actions?: ReactNode;
  /** 오류는 alert, 빈 결과는 status 로 낭독 */
  tone?: 'empty' | 'error';
  className?: string;
};

/** 빈 결과 / 오류 패널 — Figma 20:1076, 20:1250 */
export function StatePanel({
  icon,
  title,
  description,
  actions,
  tone = 'empty',
  className,
}: StatePanelProps) {
  return (
    <div className={cx(styles.panel, className)} role={tone === 'error' ? 'alert' : 'status'}>
      <span className={styles.iconWrap} aria-hidden="true">
        <Icon icon={icon} size={18} />
      </span>
      <p className={cx('t-body-medium', styles.title)}>{title}</p>
      <p className={cx('t-body-small', styles.description)}>{description}</p>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
