import React from 'react';
import {
  Search,
  Plus,
  Bell,
  User,
  Shield,
  Menu,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { UserProfile, UserRole } from '../../types';

interface TopHeaderProps {
  currentUser?: UserProfile;
  unreadNotificationCount?: number;
  unreadCount?: number;
  onOpenGlobalSearch?: () => void;
  onOpenSearch?: () => void;
  onOpenQuickAdd?: () => void;
  onOpenNotifications?: () => void;
  onOpenRoleSwitcher?: () => void;
  onToggleMobileMenu?: () => void;
  onRefresh?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  currentUser,
  unreadNotificationCount,
  unreadCount,
  onOpenGlobalSearch,
  onOpenSearch,
  onOpenQuickAdd = () => {},
  onOpenNotifications,
  onOpenRoleSwitcher = () => {},
  onToggleMobileMenu = () => {},
  onRefresh = () => {}
}) => {
  const user = currentUser || {
    id: 'usr-1',
    name: 'Jerin Varghese',
    email: 'jerin@syskode.com',
    role: 'Admin' as UserRole,
    department: 'Management'
  };

  const role = user.role || 'Admin';
  const name = user.name || 'User';
  const unread = unreadNotificationCount ?? unreadCount ?? 0;
  const handleSearch = onOpenGlobalSearch || onOpenSearch || (() => {});
  const handleNotifications = onOpenNotifications || (() => {});

  const roleBadgeColors: Record<UserRole, string> = {
    Admin: 'bg-purple-950/80 text-purple-300 border-purple-800/50',
    Management: 'bg-indigo-950/80 text-indigo-300 border-indigo-800/50',
    Sales: 'bg-emerald-950/80 text-emerald-300 border-emerald-800/50',
    'Project Manager': 'bg-blue-950/80 text-blue-300 border-blue-800/50',
    Developer: 'bg-amber-950/80 text-amber-300 border-amber-800/50',
    QA: 'bg-rose-950/80 text-rose-300 border-rose-800/50'
  };

  const badgeColor = roleBadgeColors[role] || roleBadgeColors['Admin'];

  return (
    <header className="sticky top-0 z-20 flex h-14 sm:h-16 w-full min-w-0 items-center justify-between gap-2 border-b border-zinc-800/80 bg-[#09090b]/90 px-2.5 backdrop-blur-md sm:px-6">
      {/* Mobile Menu & Search Trigger */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="shrink-0 rounded-xl p-2 text-zinc-400 hover:bg-zinc-800/80 hover:text-white md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Box */}
        <button
          onClick={handleSearch}
          className="flex h-9 min-w-0 items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 px-2.5 text-xs text-zinc-400 hover:border-zinc-700 hover:bg-zinc-900 transition-all w-10 sm:w-56 lg:w-72"
        >
          <Search className="h-4 w-4 shrink-0 text-zinc-500" />
          <span className="hidden truncate sm:inline">Search leads, projects, QA...</span>
          <kbd className="hidden sm:inline-block rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-400 border border-zinc-700/60">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        {/* Quick Add Button */}
        <button
          onClick={onOpenQuickAdd}
          className="flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-2.5 sm:px-3.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 transition-all"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Quick Add</span>
        </button>

        {/* Refresh shared database state */}
        <button
          onClick={onRefresh}
          className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
          title="Refresh database data"
        >
          <RefreshCw className="h-4 w-4" />
        </button>

        {/* Notifications Button */}
        <button
          onClick={handleNotifications}
          className="relative rounded-xl border border-zinc-800 bg-zinc-900/60 p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
          title="Notifications"
        >
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-[#09090b]">
              {unread}
            </span>
          )}
        </button>

        {/* Divider */}
        <div className="hidden h-6 w-px bg-zinc-800 sm:block" />

        {/* Role Switcher & User Profile */}
        <button
          onClick={onOpenRoleSwitcher}
          className="flex h-9 items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-1 hover:bg-zinc-800/80 transition-colors sm:p-1.5"
          title="Switch Role / View User Permissions"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800 text-zinc-200 font-bold text-xs border border-zinc-700/60">
            {name.charAt(0)}
          </div>
          <div className="hidden md:block text-left pr-1">
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-bold text-zinc-100 truncate max-w-[110px]">
                {name}
              </span>
              <Sparkles className="h-3 w-3 text-blue-400" />
            </div>
            <span
              className={`inline-block rounded px-1.5 py-0.2 text-[10px] font-bold border ${badgeColor}`}
            >
              {role}
            </span>
          </div>
        </button>
      </div>
    </header>
  );
};
