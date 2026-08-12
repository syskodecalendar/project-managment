import React, { useState } from 'react';
import { ProposalDocument, UserProfile } from '../../types';
import { hasPermission } from '../../services/permissionService';
import { documentService } from '../../services/documentService';
import { Badge } from '../common/Badge';
import {
  FileText,
  Plus,
  Search,
  Sparkles,
  Download,
  Eye,
  FileCheck,
  Building2,
  FileSpreadsheet,
  Clock,
  Layers,
  Trash2
} from 'lucide-react';

interface ProposalsViewProps {
  currentUser: UserProfile;
  onUploadProposal?: () => void;
  onOpenAISummary?: (doc: ProposalDocument) => void;
  onOpenAICompare?: () => void;
}

export const ProposalsView: React.FC<ProposalsViewProps> = ({
  currentUser,
  onUploadProposal = () => {},
  onOpenAISummary = (_doc: ProposalDocument) => {},
  onOpenAICompare = () => {}
}) => {
  const canManage = hasPermission(currentUser, 'manage_proposals');
  const canDelete = hasPermission(currentUser, 'delete_proposals');
  const [, setVersion] = useState(0);
  const documents = documentService.getDocuments();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const filteredDocs = documents.filter(doc => {
    const matchesSearch =
      doc.documentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (categoryFilter !== 'All' && doc.category !== categoryFilter) return false;
    return true;
  });

  const combinedCount = documents.filter(d => d.category === 'Combined Proposal').length;
  const technicalCount = documents.filter(d => d.category === 'Technical Proposal').length;
  const commercialCount = documents.filter(d => d.category === 'Commercial Proposal').length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800/80 shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-400" />
            Proposal Documents & Versions
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Manage combined technical & commercial proposals, version history, client approval status, and AI proposal summarizer.
          </p>
        </div>
        <div className="grid w-full grid-cols-1 gap-2 sm:flex sm:w-auto sm:items-center sm:space-x-2">
          <button
            onClick={onOpenAICompare}
            className="flex w-full items-center justify-center space-x-1.5 rounded-xl border border-indigo-700/80 bg-indigo-950/60 px-3.5 py-2 text-xs font-semibold text-indigo-200 hover:bg-indigo-900/80 transition-all cursor-pointer sm:w-auto"
          >
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>AI Compare Proposals</span>
          </button>
          {canManage && <button
            onClick={onUploadProposal}
            className="flex w-full items-center justify-center space-x-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all cursor-pointer sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            <span>Upload Proposal</span>
          </button>}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <p className="text-xs font-medium text-zinc-400">Total Proposals</p>
          <p className="text-2xl font-bold text-zinc-100 mt-1">{documents.length}</p>
        </div>
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <p className="text-xs font-medium text-zinc-400">Combined Proposals</p>
          <p className="text-2xl font-bold text-indigo-400 mt-1">{combinedCount}</p>
        </div>
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <p className="text-xs font-medium text-zinc-400">Technical Specs</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">{technicalCount}</p>
        </div>
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <p className="text-xs font-medium text-zinc-400">Commercial Scopes</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{commercialCount}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-900/40 p-3 rounded-xl border border-zinc-800/60">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search proposal document name or category..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900/90 pl-9 pr-3 py-1.5 text-xs text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 sm:pb-0">
          {(['All', 'Combined Proposal', 'Technical Proposal', 'Scope Document'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                categoryFilter === cat
                  ? 'bg-zinc-800 text-white border border-zinc-700'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Proposals Grid */}
      {filteredDocs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 p-12 text-center">
          <FileText className="mx-auto h-10 w-10 text-zinc-600 mb-3" />
          <h3 className="text-sm font-bold text-zinc-200">No Proposal Documents Found</h3>
          <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
            Upload proposal documents to track version control and leverage AI contract comparison.
          </p>
          {canManage && <button
            onClick={onUploadProposal}
            className="mt-4 inline-flex items-center space-x-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            <Plus className="h-4 w-4" />
            <span>Upload Proposal</span>
          </button>}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDocs.map(doc => {
            const currentVer = doc.versions.find(v => v.isCurrentVersion) || doc.versions[doc.versions.length - 1];

            return (
              <div
                key={doc.id}
                className="rounded-2xl border border-zinc-800/80 bg-zinc-900/80 p-5 space-y-4 hover:border-zinc-700/80 transition-all shadow-2xs"
              >
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center rounded-md bg-indigo-950/80 border border-indigo-800/50 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
                        {doc.category}
                      </span>
                      <Badge variant="blue">
                        {currentVer?.version || 'V1.0'} Current
                      </Badge>
                    </div>
                    <h3 className="text-base font-bold text-zinc-100 mt-1">
                      {doc.documentName}
                    </h3>
                  </div>
                </div>

                {/* File Details Box */}
                <div className="bg-zinc-950/60 p-3.5 rounded-xl border border-zinc-800/50 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-zinc-300">
                    <span className="font-semibold text-zinc-200 flex items-center">
                      <FileCheck className="h-4 w-4 mr-1.5 text-blue-400" />
                      {currentVer?.fileName}
                    </span>
                    <span className="text-[11px] text-zinc-400 font-mono">{currentVer?.fileSize}</span>
                  </div>

                  <p className="text-zinc-400 text-[11px]">
                    Uploaded by <strong className="text-zinc-200">{currentVer?.uploadedBy}</strong> on {currentVer?.uploadedDate}
                  </p>

                  {currentVer?.notes && (
                    <p className="text-zinc-300 text-[11px] bg-zinc-900 p-2 rounded-lg border border-zinc-800 italic">
                      "{currentVer.notes}"
                    </p>
                  )}
                </div>

                {/* Versions History */}
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-zinc-400 flex items-center">
                    <Layers className="h-3.5 w-3.5 mr-1 text-zinc-500" />
                    Version Revision History ({doc.versions.length} Total):
                  </p>
                  <div className="space-y-1 max-h-24 overflow-y-auto scrollbar-none pr-1">
                    {doc.versions.map(v => (
                      <div
                        key={v.id}
                        className={`flex items-center justify-between p-1.5 text-[11px] rounded-lg border ${
                          v.isCurrentVersion
                            ? 'bg-blue-950/30 border-blue-800/50 text-blue-200 font-semibold'
                            : 'bg-zinc-950/40 border-zinc-800/40 text-zinc-400'
                        }`}
                      >
                        <span>{v.version} - {v.fileName}</span>
                        <span className="text-[10px] text-zinc-500">{v.uploadedDate}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-stretch justify-between gap-2 border-t border-zinc-800/60 pt-2 sm:flex-row sm:items-center">
                  <button
                    onClick={() => onOpenAISummary(doc)}
                    className="flex items-center space-x-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>AI Summarize Doc</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    {canDelete && <button onClick={() => { if (window.confirm(`Delete proposal ${doc.documentName} and all its versions?`)) { documentService.deleteDocument(doc.id); setVersion(v => v + 1); } }} className="flex items-center space-x-1 text-xs font-medium text-rose-400 hover:text-rose-300 bg-rose-950/30 px-3 py-1.5 rounded-lg border border-rose-900/60"><Trash2 className="h-3.5 w-3.5" /><span>Delete</span></button>}
                    <a
                      href={`#download-${doc.id}`}
                      onClick={async e => {
                        e.preventDefault();
                        if (!currentVer) return;
                        try {
                          const url = await documentService.getDownloadUrl(currentVer);
                          if (url) window.open(url, '_blank', 'noopener,noreferrer');
                          else alert(`Demo mode file: ${currentVer.fileName}`);
                        } catch (error: any) {
                          alert(error?.message || 'Unable to create secure download link.');
                        }
                      }}
                      className="flex items-center space-x-1 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-700/60 transition-all"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
