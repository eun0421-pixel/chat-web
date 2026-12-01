import type { LucideIcon } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/cx';
import styles from './PromptCard.module.css';

type PromptCardProps = {
  /** 줄바꿈은 '\n' 으로 지정 */
  text: string;
  icon: LucideIcon;
  disabled?: boolean;
  onSelect?: (text: string) => void;
  className?: string;
};

/** Figma: Card/Prompt (13:738) — Default / Disabled, 180×112 */
export function PromptCard({ text, icon, disabled, onSelect, className }: PromptCardProps) {
  return (
    <button
      type="button"
      className={cx(styles.card, className)}
      disabled={disabled}
      onClick={() => onSelect?.(text.replace(/\n/g, ' '))}
    >
      <span className={cx(styles.text, 't-label-small')}>{text}</span>
      <Icon icon={icon} className={styles.icon} />
    </button>
  );
}
