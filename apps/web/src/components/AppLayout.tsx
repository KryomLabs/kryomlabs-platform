import { useState } from 'react';
import { Outlet } from 'react-router';
import { AppShell, Main, Sidebar } from '@kryomlabs/ui';
import { SidebarNavigation } from './SidebarNavigation.tsx';
import { TopBar } from './TopBar.tsx';

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AppShell>
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        id="app-sidebar"
        aria-label="Primary"
      >
        <SidebarNavigation onNavigate={() => setSidebarOpen(false)} />
      </Sidebar>
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          sidebarOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen((current) => !current)}
        />
        <Main>
          <Outlet />
        </Main>
      </div>
    </AppShell>
  );
}
