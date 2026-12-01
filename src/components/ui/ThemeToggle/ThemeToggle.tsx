import { Moon, Sun } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/cx';
import styles from './ThemeToggle.module.css';

export type ThemeMode = 'light' | 'dark';

type ThemeToggleProps = {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  disabled?: boolean;
  className?: string;
};

/** Figma: Toggle (13:804) — Mode Light/Dark × State Default/Disabled, 60×28 */
export function ThemeToggle({ mode, onChange, disabled, className }: ThemeToggleProps) {
  const isDark = mode === 'dark';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="다크 모드"
      disabled={disabled}
      className={cx(styles.toggle, isDark ? styles.dark : styles.light, className)}
      onClick={() => onChange(isDark ? 'light' : 'dark')}
    >
      <Icon icon={isDark ? Moon : Sun} size={16} strokeWidth={1.5} className={styles.icon} />
      <span className={styles.knob} aria-hidden="true" />
    </button>
  );
}
