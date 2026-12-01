import { cx } from '@/lib/cx';
import styles from './UserMessage.module.css';

/** Figma: User Message (22:923) — 오른쪽 정렬 말풍선 */
export function UserMessage({ text }: { text: string }) {
  return (
    <div className={styles.row}>
      <p className={cx('t-body-medium', styles.bubble)}>{text}</p>
    </div>
  );
}
