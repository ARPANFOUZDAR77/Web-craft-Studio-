import React, { useState } from 'react';
import {
  FolderKanban,
  Home,
  LayoutGrid,
  Menu,
  Moon,
  Plus,
  Search,
  Settings,
  Sun,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { AppPage } from '../../types';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { StudioTheme } from '../../hooks/useTheme';
import { PWAInstallButton } from './PWAInstallButton';

interface AppShellProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
  theme: StudioTheme;
  onToggleTheme: () => void;
  globalSearch: string;
  onGlobalSearch: (value: string) => void;
  projectCount: number;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{ id: AppPage; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'templates', label: 'Templates', icon: LayoutGrid },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const AppShell: React.FC<AppShellProps> = ({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
  globalSearch,
  onGlobalSearch,
  projectCount,
  children,
}) => {
  const isOnline = useOnlineStatus();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (page: AppPage) => {
    onNavigate(page);
    setDrawerOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activePage !== 'templates' && activePage !== 'projects') {
      onNavigate('templates');
    }
  };

  return (
    <div className="min-h-screen flex bg-neutral-50 dark:bg-slate-950 text-neutral-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:shrink-0 border-r border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 h-screen">
        <div className="h-16 px-5 flex items-center border-b border-neutral-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className="text-base font-bold tracking-tight text-neutral-900 dark:text-slate-100 whitespace-nowrap cursor-pointer"
          >
            WebCraft Studio
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activePage === item.id ||
              (item.id === 'templates' && activePage === 'preview');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-neutral-100 text-neutral-900 dark:bg-slate-800 dark:text-white'
                    : 'text-neutral-600 dark:text-slate-400 hover:bg-neutral-50 hover:text-neutral-900 dark:hover:bg-slate-800/60 dark:hover:text-slate-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.id === 'projects' && projectCount > 0 && (
                  <span className="text-xs text-neutral-400 dark:text-slate-500 tabular-nums font-mono">
                    {projectCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-neutral-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-slate-400">
            <span className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <WifiOff className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              )}
              <span>{isOnline ? 'Online · Offline Ready' : 'Offline Mode'}</span>
            </span>
          </div>
          <p className="text-[11px] leading-relaxed text-neutral-500 dark:text-slate-500">
            Your ideas. Your website. Your way.
          </p>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-950/50"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-64 h-full bg-white dark:bg-slate-900 border-r border-neutral-200 dark:border-slate-800 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-14 px-4 flex items-center justify-between border-b border-neutral-200 dark:border-slate-800">
              <span className="text-base font-bold tracking-tight">WebCraft Studio</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation"
                className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium cursor-pointer ${
                      isActive
                        ? 'bg-neutral-100 text-neutral-900 dark:bg-slate-800 dark:text-white'
                        : 'text-neutral-600 dark:text-slate-400'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </span>
                    {item.id === 'projects' && projectCount > 0 && (
                      <span className="text-xs font-mono tabular-nums text-neutral-400">{projectCount}</span>
                    )}
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-neutral-200 dark:border-slate-800 text-xs text-neutral-500 dark:text-slate-400 flex items-center gap-2">
              {isOnline ? <Wifi className="w-3.5 h-3.5 text-emerald-600" /> : <WifiOff className="w-3.5 h-3.5 text-amber-600" />}
              <span>{isOnline ? 'Online · Offline Ready' : 'Offline Mode'}</span>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-neutral-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-neutral-600 dark:text-slate-300 hover:bg-neutral-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md min-w-0">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => {
                  onGlobalSearch(e.target.value);
                  if (activePage !== 'templates' && activePage !== 'projects' && e.target.value.trim()) {
                    onNavigate('templates');
                  }
                }}
                placeholder="Search templates or projects..."
                aria-label="Search templates or projects"
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-neutral-200 dark:border-slate-700 bg-neutral-50 dark:bg-slate-800 text-sm text-neutral-900 dark:text-slate-100 placeholder:text-neutral-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
              />
            </form>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isOnline && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 mr-1 whitespace-nowrap">
                <WifiOff className="w-3.5 h-3.5" />
                Offline
              </span>
            )}
            <PWAInstallButton />
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2 rounded-lg border border-neutral-200 dark:border-slate-700 text-neutral-600 dark:text-slate-300 hover:bg-neutral-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('templates')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Website</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>
        </header>

        <main className="flex-1 min-w-0">
          {children}
        </main>

        <footer className="border-t border-neutral-200 dark:border-slate-800 px-6 py-4 text-xs text-neutral-500 dark:text-slate-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>Created by <strong className="font-medium text-neutral-700 dark:text-slate-300">Arpan Fouzdar</strong> · WebCraft Studio</span>
          <span>Offline-first · Local browser storage · No account required</span>
        </footer>
      </div>
    </div>
  );
};
