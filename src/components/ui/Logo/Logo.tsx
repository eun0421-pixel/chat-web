import { cx } from '@/lib/cx';
import logoMark from '@/assets/logo-mark.svg';
import styles from './Logo.module.css';

type LogoProps = { className?: string };

/** Figma: Logo (13:775) — 34px 검정 라운드 박스 + 흰 심볼. 사이드바·AI 아바타(22:927) 공용 */
export function Logo({ className }: LogoProps) {
  return (
    <span className={cx(styles.logo, className)} aria-hidden="true">
      <img src={logoMark} alt="" className={styles.mark} />
    </span>
  );
}
