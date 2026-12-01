import { NavLink } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { cx } from '@/lib/cx';
import styles from './Sidebar.module.css';

export type SidebarNavItem = { to: string; label: string; icon: LucideIcon };

type SidebarProps = {
  items: SidebarNavItem[];
};

/** Figma: Sidebar (13:784) + Logo (13:775). 모바일(<768)에서는 하단 탭바로 전환 */
export function Sidebar({ items }: SidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <NavLink to="/" className={styles.logo} aria-label="홈">
        <Logo />
      </NavLink>
      <nav aria-label="주요 메뉴">
        <ul className={styles.nav}>
          {items.map(({ to, label, icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                aria-label={label}
                title={label}
                className={({ isActive }) => cx(styles.navItem, isActive && styles.active)}
              >
                <Icon icon={icon} />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
