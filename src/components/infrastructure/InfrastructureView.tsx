import React from 'react';
import { AlertTriangle, Server } from 'lucide-react';
import { infrastructureService } from '../../services/infrastructureService';
import { InfrastructureManager } from './InfrastructureManager';
import { Badge } from '../common/Badge';
import { UserProfile } from '../../types';

interface InfrastructureViewProps { currentUser: UserProfile; onRefresh: () => void; }

export const InfrastructureView: React.FC<InfrastructureViewProps> = ({ currentUser, onRefresh }) => {
  const warnings = infrastructureService.getRenewalWarnings();
  return <div className="space-y-5">
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900"><Server className="h-5 w-5 text-blue-600" />Infrastructure & Domain Governance</h2>
        <p className="mt-1 text-xs text-slate-600">Add and manage domains, hosting, SSL, repositories and deployments. Every record is linked to a live project.</p>
      </div>
      <Badge variant={warnings.length ? 'amber' : 'green'}>{warnings.length} renewal alert{warnings.length === 1 ? '' : 's'}</Badge>
    </div>

    {warnings.length > 0 && <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {warnings.slice(0, 6).map(w => <div key={w.id} className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-slate-800">
        <div className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-amber-600" /><div><p className="font-bold">{w.title}</p><p>Expiry: {w.expiryDate} • {w.daysRemaining} days</p></div></div>
        <Badge variant={w.daysRemaining <= 7 ? 'red' : 'amber'}>{w.severity}</Badge>
      </div>)}
    </div>}

    <InfrastructureManager currentUser={currentUser} onRefresh={onRefresh} />
  </div>;
};
