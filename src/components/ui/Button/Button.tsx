import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Button.module.css';

export type ButtonVariant = 'main' | 'alternative' | 'outlined' | 'ghost';
export type ButtonSize = 'md' | 'sm';

type BaseProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 라벨 앞 아이콘 */
  icon?: ReactNode;
  /** 라벨 뒤 아이콘 */
  trailingIcon?: ReactNode;
  type?: 'button' | 'submit' | 'reset';
};

type LabeledProps = BaseProps & { iconOnly?: false };
/** 아이콘 전용 버튼은 aria-label 필수 */
type IconOnlyProps = BaseProps & { iconOnly: true; 'aria-label': string };

export type ButtonProps = LabeledProps | IconOnlyProps;

/** Figma: Button (13:609) — Main / Alternative / Outlined / Ghost × Medium(32) / Small(28) */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'main',
    size = 'md',
    iconOnly = false,
    icon,
    trailingIcon,
    type = 'button',
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        styles.button,
        styles[variant],
        styles[size],
        size === 'md' ? 't-body-medium' : 't-body-small',
        iconOnly && styles.iconOnly,
        className,
      )}
      {...rest}
    >
      {icon}
      {!iconOnly && children}
      {trailingIcon}
    </button>
  );
});
