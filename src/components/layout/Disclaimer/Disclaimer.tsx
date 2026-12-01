import { cx } from '@/lib/cx';
import styles from './Disclaimer.module.css';

type DisclaimerProps = { text: string; className?: string };

/** Figma: Disclaimer (13:559) */
export function Disclaimer({ text, className }: DisclaimerProps) {
  return <p className={cx('t-label-small', styles.disclaimer, className)}>{text}</p>;
}
