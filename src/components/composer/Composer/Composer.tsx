import {
  forwardRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { ArrowRight, CirclePlus, Image as ImageIcon, Layers, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Select } from '@/components/ui/Select';
import type { MenuItem } from '@/components/ui/Menu';
import { MOBILE_QUERY, useMediaQuery } from '@/hooks/useMediaQuery';
import { cx } from '@/lib/cx';
import styles from './Composer.module.css';

export type ComposerSubmit = { text: string; scope: string; files: File[] };

export type ComposerHandle = {
  /** 입력창에 포커스하고 커서를 끝으로 이동 */
  focus: () => void;
};

type ComposerProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (payload: ComposerSubmit) => void;
  scope: string;
  onScopeChange: (scope: string) => void;
  scopeOptions: MenuItem[];
  placeholder: string;
  maxLength: number;
  disabled?: boolean;
  className?: string;
};

/** textarea 자동 높이 최대치 (body-medium 21px × 6줄) */
const MAX_TEXTAREA_HEIGHT = 126;

const ATTACH_ACTIONS = [
  { kind: 'file', label: '파일 첨부', icon: CirclePlus },
  { kind: 'image', label: '이미지 첨부', icon: ImageIcon },
] as const;

/**
 * Figma: Field/Composer (13:752) — Default / Disabled, 756×158
 * Enter 전송 · Shift+Enter 줄바꿈 · 한글 조합 중 Enter 무시
 */
export const Composer = forwardRef<ComposerHandle, ComposerProps>(function Composer(
  {
    value,
    onChange,
    onSubmit,
    scope,
    onScopeChange,
    scopeOptions,
    placeholder,
    maxLength,
    disabled,
    className,
  },
  ref,
) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const isMobile = useMediaQuery(MOBILE_QUERY);

  useImperativeHandle(ref, () => ({
    focus: () => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    },
  }));

  // 내용에 맞춰 높이 조절
  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, MAX_TEXTAREA_HEIGHT)}px`;
  }, [value]);

  const canSubmit = !disabled && value.trim().length > 0;

  const submit = () => {
    if (!canSubmit) return;
    onSubmit({ text: value.trim(), scope, files });
    setFiles([]);
  };

  const onFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  const onPickFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    if (picked.length) setFiles((prev) => [...prev, ...picked]);
    e.target.value = '';
  };

  return (
    <form className={cx(styles.composer, className)} onSubmit={onFormSubmit}>
      <div className={styles.topRow}>
        <label className="sr-only" htmlFor="composer-input">
          질문 입력
        </label>
        <textarea
          id="composer-input"
          ref={textareaRef}
          className={cx('t-body-medium', styles.input)}
          rows={1}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <Select
          aria-label="질문 범위"
          options={scopeOptions}
          value={scope}
          placeholder={scopeOptions[0]?.label ?? ''}
          onChange={onScopeChange}
          icon={<Icon icon={Layers} />}
          disabled={disabled}
        />
      </div>

      {files.length > 0 && (
        <ul className={styles.files} aria-label="첨부 파일">
          {files.map((file, i) => (
            <li key={`${file.name}-${i}`}>
              <Button
                variant="alternative"
                size="sm"
                trailingIcon={<Icon icon={X} />}
                aria-label={`${file.name} 첨부 취소`}
                onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
              >
                {file.name}
              </Button>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.bottomRow}>
        <div className={styles.actions}>
          {ATTACH_ACTIONS.map(({ label, icon, kind }) => {
            const onClick = () =>
              (kind === 'image' ? imageInputRef : fileInputRef).current?.click();
            // 모바일: 아이콘 전용 (docs/rules/03-layout-responsive.md)
            return isMobile ? (
              <Button
                key={kind}
                variant="ghost"
                size="sm"
                iconOnly
                aria-label={label}
                icon={<Icon icon={icon} />}
                disabled={disabled}
                onClick={onClick}
              />
            ) : (
              <Button
                key={kind}
                variant="ghost"
                size="sm"
                icon={<Icon icon={icon} />}
                disabled={disabled}
                onClick={onClick}
              >
                {label}
              </Button>
            );
          })}
          <input ref={fileInputRef} type="file" multiple hidden onChange={onPickFiles} />
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={onPickFiles}
          />
        </div>
        <div className={styles.send}>
          <span className={cx('t-body-medium', styles.counter)} aria-live="polite">
            {value.length}/{maxLength}
          </span>
          <Button
            type="submit"
            variant="main"
            size="md"
            iconOnly
            aria-label="전송"
            icon={<Icon icon={ArrowRight} />}
            disabled={!canSubmit}
          />
        </div>
      </div>
    </form>
  );
});
