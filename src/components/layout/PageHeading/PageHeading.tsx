import { cx } from '@/lib/cx';
import styles from './PageHeading.module.css';

type PageHeadingProps = {
  /** 인사 줄 앞부분 (예: "안녕하세요,") — 없으면 인사 줄 생략 */
  greeting?: string;
  /** 그라데이션 강조 이름 (예: "홍길동님") */
  name?: string;
  title: string;
  /** 줄바꿈은 '\n' */
  subtitle?: string;
  className?: string;
};

/** Figma: Heading (13:542) + Subtext (13:547) */
export function PageHeading({ greeting, name, title, subtitle, className }: PageHeadingProps) {
  return (
    <header className={cx(styles.heading, className)}>
      <h1 className={cx('t-heading-h1', styles.title)}>
        {greeting && (
          <span className={styles.greetingLine}>
            <span className={styles.greeting}>{greeting}</span>
            {name && <span className="t-gradient-highlight">{name}</span>}
          </span>
        )}
        <span className={cx('t-gradient-heading', styles.mainLine)}>{title}</span>
      </h1>
      {subtitle && <p className={cx('t-body-medium', styles.subtitle)}>{subtitle}</p>}
    </header>
  );
}
