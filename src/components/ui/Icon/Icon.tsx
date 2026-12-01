import type { LucideIcon, LucideProps } from 'lucide-react';

type IconProps = Omit<LucideProps, 'ref'> & {
  icon: LucideIcon;
  /** Figma: 기본 14px, 테마 아이콘 16px */
  size?: 14 | 16 | 18;
};

/**
 * Figma 아이콘 규격(14×14, stroke 1px)을 lucide 아이콘에 적용한다.
 * absoluteStrokeWidth 로 크기와 무관하게 실제 1px 선 두께를 유지.
 */
export function Icon({ icon: Glyph, size = 14, strokeWidth = 1, ...rest }: IconProps) {
  return (
    <Glyph
      size={size}
      strokeWidth={strokeWidth}
      absoluteStrokeWidth
      aria-hidden="true"
      focusable="false"
      {...rest}
    />
  );
}
