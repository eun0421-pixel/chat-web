import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';
import { SystemControls } from '@/components/layout/SystemControls';
import { EngineStatusProvider, useEngineStatus } from '@/context/EngineStatusContext';
import { ENGINE_LABEL, NAV_ITEMS } from '@/data/app';
import { useThemeMode } from '@/hooks/useThemeMode';
import styles from './AppShell.module.css';

/** 모든 페이지 공통 셸 — docs/rules/03-layout-responsive.md §1 */
export function AppShell() {
  return (
    <EngineStatusProvider>
      <ShellLayout />
    </EngineStatusProvider>
  );
}

function ShellLayout() {
  const [themeMode, setThemeMode] = useThemeMode();
  const { status: engineStatus, reconnecting, reconnect } = useEngineStatus();

  return (
    <div className={styles.shell}>
      <Sidebar items={NAV_ITEMS} />
      <main className={styles.main}>
        <SystemControls
          engineStatus={engineStatus}
          engineLabel={reconnecting ? ENGINE_LABEL.reconnecting : ENGINE_LABEL[engineStatus]}
          onReconnect={reconnect}
          reconnecting={reconnecting}
          reconnectLabel={ENGINE_LABEL.reconnectAction}
          themeMode={themeMode}
          onThemeChange={setThemeMode}
        />
        <Outlet />
      </main>
    </div>
  );
}
