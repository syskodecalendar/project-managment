import React from 'react';
import { DashboardCharts } from '../dashboard/DashboardCharts';
import { KPICards } from '../dashboard/KPICards';
import { leadService } from '../../services/leadService';
import { projectService } from '../../services/projectService';
import { qaService } from '../../services/qaService';

export const ReportsView: React.FC = () => {
  const leadStats = leadService.getLeadStats() || { conversionRate: 0, pipelineValue: 0, wonRevenue: 0 };
  const projectStats = projectService.getProjectStats() || { active: 0, onTrack: 0, atRisk: 0 };
  const qaStats = qaService.getQAStats() || { passPercentage: 0, criticalDefects: 0, passed: 0, failed: 0 };

  return (
    <div className="space-y-6">
      <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800/80 shadow-xs">
        <h2 className="text-xl font-bold text-zinc-100">
          Executive Reports & Syskode Business Intelligence
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Real-time metrics on Lead conversion rates, Revenue pipeline forecast, Project completion health, and QA pass ratios.
        </p>
      </div>

      <KPICards leadStats={leadStats} projectStats={projectStats} />

      <DashboardCharts />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 text-xs space-y-2">
          <h3 className="font-bold text-sm text-zinc-100">Lead Conversion</h3>
          <p className="text-zinc-300">Win Rate: <strong className="text-blue-400">{leadStats.conversionRate || 0}%</strong></p>
          <p className="text-zinc-300">Total Pipeline Value: <strong className="text-emerald-400">BHD {(leadStats.pipelineValue || 0).toLocaleString()}</strong></p>
          <p className="text-zinc-300">Won Deal Revenue: <strong className="text-indigo-400">BHD {(leadStats.wonRevenue || 0).toLocaleString()}</strong></p>
        </div>

        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 text-xs space-y-2">
          <h3 className="font-bold text-sm text-zinc-100">Project Health</h3>
          <p className="text-zinc-300">Active Projects: <strong className="text-blue-400">{projectStats.active || 0}</strong></p>
          <p className="text-zinc-300">Projects On Track: <strong className="text-emerald-400">{projectStats.onTrack || 0}</strong></p>
          <p className="text-zinc-300">At Risk / Delayed: <strong className="text-amber-400">{projectStats.atRisk || 0}</strong></p>
        </div>

        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 text-xs space-y-2">
          <h3 className="font-bold text-sm text-zinc-100">QA Quality Metrics</h3>
          <p className="text-zinc-300">Pass Ratio: <strong className="text-emerald-400">{qaStats.passPercentage || 0}%</strong></p>
          <p className="text-zinc-300">Critical Defects: <strong className="text-rose-400">{qaStats.criticalDefects || 0}</strong></p>
          <p className="text-zinc-300">Total Tests Executed: <strong className="text-zinc-100">{(qaStats.passed || 0) + (qaStats.failed || 0)}</strong></p>
        </div>
      </div>
    </div>
  );
};

