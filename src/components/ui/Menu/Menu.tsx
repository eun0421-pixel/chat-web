import { forwardRef, type KeyboardEvent } from 'react';
import { cx } from '@/lib/cx';
import styles from './Menu.module.css';

export type MenuItem = { value: string; label: string };

type MenuProps = {
  items: MenuItem[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  size?: 'md' | 'sm';
  id?: string;
  'aria-label'?: string;
  className?: string;
  onKeyDown?: (event: KeyboardEvent<HTMLUListElement>) => void;
};

/** Figma: Menu/List (13:790) — Medium(32) / Small(28), 폭 176 */
export const Menu = forwardRef<HTMLUListElement, MenuProps>(function Menu(
  { items, selectedValue, onSelect, size = 'md', id, className, onKeyDown, ...aria },
  ref,
) {
  return (
    <ul
      ref={ref}
      id={id}
      role="listbox"
      tabIndex={-1}
      aria-label={aria['aria-label']}
      className={cx(styles.menu, className)}
      onKeyDown={onKeyDown}
    >
      {items.map((item) => {
        const selected = item.value === selectedValue;
        return (
          <li
            key={item.value}
            role="option"
            aria-selected={selected}
            tabIndex={-1}
            data-value={item.value}
            className={cx(
              styles.item,
              styles[size],
              size === 'md' ? 't-body-medium' : 't-body-small',
              selected && styles.selected,
            )}
            onClick={() => onSelect(item.value)}
          >
            {item.label}
          </li>
        );
      })}
    </ul>
  );
});
