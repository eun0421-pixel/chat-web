import { useId, type FormEvent } from 'react';
import { Layers, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Select } from '@/components/ui/Select';
import type { MenuItem } from '@/components/ui/Menu';
import { MOBILE_QUERY, useMediaQuery } from '@/hooks/useMediaQuery';
import { cx } from '@/lib/cx';
import styles from './SearchBar.module.css';

type SearchBarProps = {
  query: string;
  onQueryChange: (query: string) => void;
  category?: string;
  /** 이 값(예: 'all')이면 트리거는 placeholder 모양, 메뉴에서는 선택 표시 */
  categoryPlaceholderValue?: string;
  onCategoryChange: (category: string) => void;
  categoryOptions: MenuItem[];
  categoryPlaceholder: string;
  onSubmit: () => void;
  placeholder: string;
  submitLabel: string;
  disabled?: boolean;
  className?: string;
};

/**
 * Figma: Search/Bar (19:363) — Default(빈 입력, 1.5px) / Focused(입력 중·완료, 2px) / Disabled
 */
export function SearchBar({
  query,
  onQueryChange,
  category,
  categoryPlaceholderValue,
  onCategoryChange,
  categoryOptions,
  categoryPlaceholder,
  onSubmit,
  placeholder,
  submitLabel,
  disabled,
  className,
}: SearchBarProps) {
  const inputId = useId();
  // 모바일(<768): 카테고리는 아이콘 + chevron 만 (decisions D-3)
  const isMobile = useMediaQuery(MOBILE_QUERY);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!disabled) onSubmit();
  };

  return (
    <form
      role="search"
      className={cx(
        styles.bar,
        query && styles.filled,
        disabled && styles.disabled,
        className,
      )}
      onSubmit={handleSubmit}
    >
      <Select
        appearance="field"
        align="start"
        aria-label="검색 카테고리"
        options={categoryOptions}
        value={category}
        placeholderValue={categoryPlaceholderValue}
        placeholder={categoryPlaceholder}
        onChange={onCategoryChange}
        icon={<Icon icon={Layers} />}
        disabled={disabled}
        compact={isMobile}
      />
      <label className={styles.inputWrap} htmlFor={inputId}>
        <Icon icon={Search} className={styles.searchIcon} />
        <span className="sr-only">검색어</span>
        <input
          id={inputId}
          type="search"
          className={cx('t-body-medium', styles.input)}
          value={query}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </label>
      <Button type="submit" variant="main" size="md" icon={<Icon icon={Search} />} disabled={disabled}>
        {submitLabel}
      </Button>
    </form>
  );
}
