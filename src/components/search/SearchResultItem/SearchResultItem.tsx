import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/cx';
import styles from './SearchResultItem.module.css';

type SearchResultItemProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** 예: "설비 데이터 · 2026.11.30" */
  meta: string;
  onOpen: () => void;
  className?: string;
};

/** Figma: Search/Result Item (19:364) — 아이콘 + 제목/설명/메타 + 열기(Ghost icon only) */
export function SearchResultItem({
  icon,
  title,
  description,
  meta,
  onOpen,
  className,
}: SearchResultItemProps) {
  return (
    <article className={cx(styles.item, className)} onClick={onOpen}>
      <span className={styles.iconWrap} aria-hidden="true">
        <Icon icon={icon} />
      </span>
      <div className={styles.text}>
        <h3 className={cx('t-body-medium', styles.title)}>{title}</h3>
        <p className={cx('t-body-small', styles.description)}>{description}</p>
        <p className={cx('t-label-small', styles.meta)}>{meta}</p>
      </div>
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        aria-label={`열기: ${title}`}
        icon={<Icon icon={ArrowRight} />}
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
      />
    </article>
  );
}
