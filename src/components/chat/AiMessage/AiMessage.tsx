import type { ReactNode } from 'react';
import { Logo } from '@/components/ui/Logo';
import { cx } from '@/lib/cx';
import styles from './AiMessage.module.css';

type AiMessageProps = {
  children: ReactNode;
  /** 스크린리더용 발화자 */
  srLabel?: string;
  busy?: boolean;
};

/** Figma: AI Message (22:926) — 아바타(Logo 34) + 답변(gap 10) */
export function AiMessage({ children, srLabel = 'AI 답변', busy }: AiMessageProps) {
  return (
    <article className={styles.row} aria-busy={busy || undefined}>
      <Logo />
      <div className={styles.answer}>
        <span className="sr-only">{srLabel}</span>
        {children}
      </div>
    </article>
  );
}

/** 답변 작성 중 [임시 규칙 — Figma 미정의] */
export function TypingIndicator({ label }: { label: string }) {
  return (
    <p className={cx('t-body-medium', styles.typing)} role="status">
      <span className={styles.dots} aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {label}
    </p>
  );
}
