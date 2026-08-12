import React from 'react';
import { UserProfile, UserRole, AppPermission } from '../../types';
import { hasPermission } from '../../services/permissionService';
import {
  LayoutDashboard,
  Users2,
  Calendar,
  FileText,
  Briefcase,
  CheckSquare,
  ShieldCheck,
  Server,
  UserCheck,
  BarChart3,
  History,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X
} from 'lucide-react';

export type NavTab = 
  | 'dashboard'
  | 'leads'
  | 'meetings'
  | 'proposals'
  | 'projects'
  | 'tasks'
  | 'qa'
  | 'infrastructure'
  | 'team'
  | 'reports'
  | 'activity'
  | 'settings';

interface SidebarProps {
  activeTab?: string;
  currentTab?: string;
  onChangeTab?: (tab: any) => void;
  onSelectTab?: (tab: any) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  currentUserRole?: UserRole;
  currentUser?: UserProfile;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  badgeCounts?: {
    leads?: number;
    meetings?: number;
    tasks?: number;
    qa?: number;
    renewals?: number;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  currentTab,
  onChangeTab,
  onSelectTab,
  isCollapsed = false,
  onToggleCollapse = () => {},
  currentUser,
  isMobileOpen = false,
  onCloseMobile = () => {},
  badgeCounts = {} as NonNullable<SidebarProps['badgeCounts']>
}) => {
  const selectedTab = activeTab || currentTab || 'dashboard';
  const handleSelectTab = onChangeTab || onSelectTab || (() => {});
  const counts = badgeCounts;
  const allNavItems: Array<{ id: NavTab; label: string; icon: any; badge?: number; permission: AppPermission }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, permission: 'view_dashboard' },
    { id: 'leads', label: 'Leads', icon: Users2, badge: counts?.leads, permission: 'view_leads' },
    { id: 'meetings', label: 'Meetings', icon: Calendar, badge: counts?.meetings, permission: 'view_meetings' },
    { id: 'proposals', label: 'Proposals', icon: FileText, permission: 'view_proposals' },
    { id: 'projects', label: 'Projects', icon: Briefcase, permission: 'view_projects' },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: counts?.tasks, permission: 'view_tasks' },
    { id: 'qa', label: 'QA / Test Cases', icon: ShieldCheck, badge: counts?.qa, permission: 'view_qa' },
    { id: 'infrastructure', label: 'Infrastructure', icon: Server, badge: counts?.renewals, permission: 'view_infrastructure' },
    { id: 'team', label: 'Team & Matrix', icon: UserCheck, permission: 'view_team' },
    { id: 'reports', label: 'Reports', icon: BarChart3, permission: 'view_reports' },
    { id: 'activity', label: 'Audit Activity', icon: History, permission: 'view_activity' },
    { id: 'settings', label: 'Settings', icon: Settings, permission: 'view_settings' },
  ];
  const navItems = allNavItems.filter(item => !currentUser || hasPermission(currentUser, item.permission));

  const showLabels = !isCollapsed || isMobileOpen;

  return (
    <>
      {isMobileOpen && (
        <button
          aria-label="Close navigation menu"
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-[1px] md:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh w-[86vw] max-w-72 flex-col bg-[#09090b] text-zinc-300 border-r border-zinc-800/80 shadow-2xl transition-all duration-300 md:relative md:z-30 md:h-full md:max-w-none md:shadow-none ${
          isCollapsed ? 'md:w-20' : 'md:w-64'
        } ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-zinc-800/80 px-4">
        {showLabels ? (
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-lg shadow-md shadow-blue-500/20">
              S
            </div>
            <div>
              <h1 className="text-sm font-bold text-zinc-100 tracking-wide">
                SYSKODE
              </h1>
              <p className="text-[10px] text-blue-400 font-semibold tracking-wider uppercase">
                Project Hub
              </p>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-lg">
            S
          </div>
        )}

        <button
          onClick={onToggleCollapse}
          className="hidden md:flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
        <button
          onClick={onCloseMobile}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white md:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3 scrollbar-none">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = selectedTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => { handleSelectTab(item.id); onCloseMobile(); }}
              className={`group flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-zinc-800/90 text-white border border-zinc-700/80 shadow-sm'
                  : 'text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-200'
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 transition-transform group-hover:scale-105 ${isActive ? 'text-blue-400' : 'text-zinc-400 group-hover:text-zinc-200'}`} />
              
              {showLabels && (
                <span className="ml-3 flex-1 text-left truncate">{item.label}</span>
              )}

              {showLabels && item.badge ? (
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-xs font-bold ${
                    isActive ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {item.badge}
                </span>
              ) : !showLabels && item.badge ? (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500 ring-2 ring-[#09090b]" />
              ) : null}
            </button>
          );
        })}
      </nav>

      {/* Syskode W.L.L. Enterprise Badge Footer */}
      {showLabels && (
        <div className="m-3 rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3 text-xs">
          <div className="flex items-center space-x-2 text-blue-400 font-semibold">
            <Sparkles className="h-4 w-4" />
            <span>Syskode Tech W.L.L.</span>
          </div>
          <p className="mt-1 text-[11px] text-zinc-400">
            Internal Business Portal v2.6
          </p>
        </div>
      )}
      </aside>
    </>
  );
};
