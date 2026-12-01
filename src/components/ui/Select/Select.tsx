import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button, type ButtonSize } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Menu, type MenuItem } from '@/components/ui/Menu';
import { cx } from '@/lib/cx';
import styles from './Select.module.css';

type SelectProps = {
  options: MenuItem[];
  value?: string;
  placeholder: string;
  onChange: (value: string) => void;
  /** 트리거 라벨 앞 아이콘 */
  icon?: ReactNode;
  size?: ButtonSize;
  disabled?: boolean;
  /** 메뉴를 트리거 오른쪽 끝에 맞출지 */
  align?: 'start' | 'end';
  /**
   * button: pill 모양(Composer Scope 13:756)
   * field: Field/Select 모양(13:817) — 반경 14, Disabled 시 테두리
   */
  appearance?: 'button' | 'field';
  /** 트리거 라벨 접두어 (예: '기간' → "기간: 최근 30일") */
  valuePrefix?: string;
  /**
   * 이 값이 선택되면 트리거는 placeholder 모양(tertiary)으로 표시하되,
   * 메뉴에서는 선택 항목으로 표시한다. (Figma 20:535: '전체 도메인')
   */
  placeholderValue?: string;
  /** 트리거에 텍스트 없이 아이콘 + chevron 만 표시 (모바일 검색 카테고리, D-3) */
  compact?: boolean;
  'aria-label': string;
  className?: string;
};

/**
 * Figma: Field/Select (13:817) + Menu/List (13:790).
 * 트리거는 Alternative 버튼 형태(Composer Scope 13:756 기준), 열리면 Menu 표시.
 */
export function Select({
  options,
  value,
  placeholder,
  onChange,
  icon,
  size = 'md',
  disabled,
  align = 'end',
  appearance = 'button',
  valuePrefix,
  placeholderValue,
  compact,
  className,
  ...aria
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuId = useId();
  const isPlaceholderValue = value === undefined || value === placeholderValue;
  const selected = isPlaceholderValue ? undefined : options.find((o) => o.value === value);
  const displayText = selected
    ? valuePrefix
      ? `${valuePrefix}: ${selected.label}`
      : selected.label
    : placeholder;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    // 열리면 선택된 항목(없으면 첫 항목)에 포커스
    const target =
      menuRef.current?.querySelector<HTMLLIElement>('[aria-selected="true"]') ??
      menuRef.current?.querySelector<HTMLLIElement>('[role="option"]');
    target?.focus();
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const choose = (next: string) => {
    onChange(next);
    close();
  };

  const onTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
    }
  };

  const onMenuKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLLIElement>('[role="option"]') ?? [],
    );
    const index = items.indexOf(document.activeElement as HTMLLIElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[Math.min(index + 1, items.length - 1)]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[Math.max(index - 1, 0)]?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const v = items[index]?.dataset.value;
      if (v) choose(v);
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      e.preventDefault();
      close();
    }
  };

  return (
    <div ref={rootRef} className={cx(styles.root, className)}>
      <Button
        ref={triggerRef}
        variant="alternative"
        size={size}
        disabled={disabled}
        icon={icon}
        trailingIcon={<Icon icon={ChevronDown} />}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`${aria['aria-label']}: ${selected?.label ?? placeholder}`}
        className={cx(appearance === 'field' && styles.field)}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onTriggerKeyDown}
      >
        {!compact && <span className={cx(!selected && styles.placeholder)}>{displayText}</span>}
      </Button>
      {open && (
        <Menu
          ref={menuRef}
          id={menuId}
          aria-label={aria['aria-label']}
          items={options}
          selectedValue={value}
          size={size}
          onSelect={choose}
          onKeyDown={onMenuKeyDown}
          className={cx(styles.popover, align === 'end' ? styles.alignEnd : styles.alignStart)}
        />
      )}
    </div>
  );
}
