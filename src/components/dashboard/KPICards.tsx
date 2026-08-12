import React from 'react';
import {
  Users2,
  Calendar,
  FileText,
  Briefcase,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  DollarSign
} from 'lucide-react';

import { leadService } from '../../services/leadService';
import { projectService } from '../../services/projectService';
import { infrastructureService } from '../../services/infrastructureService';

interface KPICardsProps {
  leadCounts?: Record<string, number>;
  activeProjectsCount?: number;
  qaProjectsCount?: number;
  renewalAlertsCount?: number;
  totalPipelineValue?: number;
  onNavigate?: (tab: string) => void;
  leadStats?: any;
  projectStats?: any;
}

export const KPICards: React.FC<KPICardsProps> = ({
  leadCounts: propLeadCounts,
  activeProjectsCount: propActiveProjectsCount,
  qaProjectsCount: propQaProjectsCount,
  renewalAlertsCount: propRenewalAlertsCount,
  totalPipelineValue: propTotalPipelineValue,
  onNavigate = (_tab: string) => {},
  leadStats,
  projectStats
}) => {
  const leadCounts = propLeadCounts || leadService.getPipelineCounts();
  const leadStatsData = leadStats || leadService.getLeadStats();
  const projectStatsData = projectStats || projectService.getProjectStats();

  const activeProjectsCount = propActiveProjectsCount ?? projectStatsData.active ?? 0;
  const qaProjectsCount = propQaProjectsCount ?? projectStatsData.inQA ?? 0;
  const renewalAlertsCount = propRenewalAlertsCount ?? infrastructureService.getRenewalWarnings().length;
  const totalPipelineValue = propTotalPipelineValue ?? leadStatsData.pipelineValue ?? 0;

  const cards = [
    {
      title: 'Total Active Leads',
      value: (leadCounts.New || 0) + (leadCounts.Contacted || 0) + (leadCounts['Follow-up'] || 0) + (leadCounts.Meeting || 0) + (leadCounts.Proposal || 0) + (leadCounts.Negotiation || 0),
      subtitle: `${leadCounts['Follow-up'] || 0} follow-ups due today`,
      icon: Users2,
      color: 'blue',
      tab: 'leads'
    },
    {
      title: 'Pipeline Value',
      value: `BHD ${(totalPipelineValue || 0).toLocaleString()}`,
      subtitle: 'Weighted active commercial pipeline',
      icon: DollarSign,
      color: 'emerald',
      tab: 'leads'
    },
    {
      title: 'Meetings Scheduled',
      value: leadCounts.Meeting || 0,
      subtitle: 'Client discovery & requirements calls',
      icon: Calendar,
      color: 'purple',
      tab: 'meetings'
    },
    {
      title: 'Proposals Active',
      value: (leadCounts.Proposal || 0) + (leadCounts.Negotiation || 0),
      subtitle: `${leadCounts.Negotiation || 0} in active commercial negotiation`,
      icon: FileText,
      color: 'amber',
      tab: 'proposals'
    },
    {
      title: 'Active Projects',
      value: activeProjectsCount,
      subtitle: `${qaProjectsCount} in QA • ${projectStatsData.averageCompletion ?? 0}% average completion`,
      icon: Briefcase,
      color: 'indigo',
      tab: 'projects'
    },
    {
      title: 'Renewal Warnings',
      value: renewalAlertsCount,
      subtitle: 'Domain, Hosting & SSL expiries <=60d',
      icon: AlertTriangle,
      color: renewalAlertsCount > 0 ? 'rose' : 'slate',
      tab: 'infrastructure'
    }
  ];

  const colorStyles: Record<string, { bg: string; icon: string; text: string }> = {
    blue: { bg: 'bg-blue-950/50 border border-blue-800/40', icon: 'text-blue-400', text: 'text-blue-400' },
    emerald: { bg: 'bg-emerald-950/50 border border-emerald-800/40', icon: 'text-emerald-400', text: 'text-emerald-400' },
    purple: { bg: 'bg-purple-950/50 border border-purple-800/40', icon: 'text-purple-400', text: 'text-purple-400' },
    amber: { bg: 'bg-amber-950/50 border border-amber-800/40', icon: 'text-amber-400', text: 'text-amber-400' },
    indigo: { bg: 'bg-indigo-950/50 border border-indigo-800/40', icon: 'text-indigo-400', text: 'text-indigo-400' },
    rose: { bg: 'bg-rose-950/50 border border-rose-800/40', icon: 'text-rose-400', text: 'text-rose-400' },
    slate: { bg: 'bg-zinc-800/60 border border-zinc-700/40', icon: 'text-zinc-400', text: 'text-zinc-400' }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((c, idx) => {
        const Icon = c.icon;
        const style = colorStyles[c.color] || colorStyles.blue;

        return (
          <div
            key={idx}
            onClick={() => onNavigate(c.tab)}
            className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4 hover:border-zinc-700 hover:bg-zinc-900 transition-all cursor-pointer shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  {c.title}
                </span>
                <div className={`p-2 rounded-xl ${style.bg}`}>
                  <Icon className={`h-4 w-4 ${style.icon}`} />
                </div>
              </div>
              <p className="mt-2 text-2xl font-bold text-zinc-100 tracking-tight">
                {c.value}
              </p>
            </div>

            <p className="mt-3 text-[11px] font-medium text-zinc-500 truncate">
              {c.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
};
