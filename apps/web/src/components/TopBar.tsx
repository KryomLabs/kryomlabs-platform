import { useState } from 'react';
import { useLocation } from 'react-router';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import {
  Avatar,
  Badge,
  Breadcrumbs,
  EmptyState,
  IconButton,
  Modal,
  TopHeader,
  useTheme,
} from '@kryomlabs/ui';
import { breadcrumbsFor, findRoute } from '../app/navigation.ts';
import { findResearchSection } from '../app/research.ts';

export function TopBar({
  sidebarOpen,
  onMenuClick,
}: {
  sidebarOpen: boolean;
  onMenuClick: () => void;
}) {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const current = findRoute(pathname);
  const researchSection = findResearchSection(pathname);
  const mobileTitle =
    researchSection?.label ?? current?.item.label ?? 'Not found';

  return (
    <>
      <TopHeader>
        <IconButton
          label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={sidebarOpen}
          aria-controls="app-sidebar"
          onClick={onMenuClick}
          className="md:hidden"
        >
          {sidebarOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </IconButton>
        <div className="min-w-0 flex-1">
          <Breadcrumbs
            items={breadcrumbsFor(pathname)}
            className="hidden md:block"
          />
          <p className="truncate text-sm font-medium text-primary md:hidden">
            {mobileTitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Search (coming soon)"
          className="hidden items-center gap-2 rounded-md border border-line-strong bg-app px-3 py-1.5 text-sm text-muted hover:border-muted sm:flex"
        >
          <Search aria-hidden="true" className="h-4 w-4" />
          <span>Search</span>
          <Badge variant="neutral">Soon</Badge>
        </button>
        <IconButton
          label={
            theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
          }
          onClick={toggleTheme}
        >
          {theme === 'dark' ? (
            <Sun aria-hidden="true" />
          ) : (
            <Moon aria-hidden="true" />
          )}
        </IconButton>
        <div className="flex items-center gap-2">
          <Avatar name="Guest" size="sm" />
          <div className="hidden lg:block">
            <p className="text-sm font-medium text-primary">Guest</p>
            <p className="text-xs text-muted">Placeholder</p>
          </div>
        </div>
      </TopHeader>
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search"
        description="Search across research content."
      >
        <EmptyState
          icon={<Search aria-hidden="true" />}
          title="Search is not available yet"
          description="Full-text search across research content is planned for a later milestone."
        />
      </Modal>
    </>
  );
}
