import { ProposalDocument, DocumentVersion, DocumentCategory } from '../types';
import { mockProposals } from '../data/mockData';
import { activityService } from './activityService';
import { databaseService, createDatabaseId } from './databaseService';
import { storageService } from './storageService';

const STORAGE_KEY = 'syskode_documents_store';

function loadDocuments(): ProposalDocument[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed;
    } catch (_) {}
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProposals));
  return mockProposals;
}

function saveDocuments(docs: ProposalDocument[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
  databaseService.queueSync(STORAGE_KEY, docs);
}

export const documentService = {
  getDocuments(): ProposalDocument[] {
    return loadDocuments();
  },

  getDocumentsByLead(leadId: string): ProposalDocument[] {
    return loadDocuments().filter(d => d.leadId === leadId);
  },

  async uploadProposal(
    leadId: string,
    documentName: string,
    category: DocumentCategory,
    file: File,
    uploadedBy: string,
    notes?: string
  ): Promise<ProposalDocument> {
    const docs = loadDocuments();
    let doc = docs.find(d => d.leadId === leadId && d.category === category && d.documentName === documentName);

    const versionNum = doc ? doc.versions.length + 1 : 1;
    const versionStr = `V${versionNum}.0`;
    const storagePath = await storageService.upload('proposals', leadId, file);
    const newVersion: DocumentVersion = {
      id: createDatabaseId(),
      version: versionStr,
      fileName: file.name,
      fileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      fileType: file.type || 'application/octet-stream',
      storagePath,
      uploadedBy,
      uploadedDate: new Date().toISOString().split('T')[0],
      notes,
      isCurrentVersion: true
    };

    if (doc) {
      doc.versions.forEach(v => (v.isCurrentVersion = false));
      doc.versions.push(newVersion);
      doc.currentVersionId = newVersion.id;
    } else {
      doc = {
        id: createDatabaseId(),
        leadId,
        documentName,
        category,
        currentVersionId: newVersion.id,
        versions: [newVersion]
      };
      docs.unshift(doc);
    }

    saveDocuments(docs);
    activityService.logActivity(uploadedBy, 'Proposal Uploaded', 'proposal', doc.id, `Uploaded proposal document "${documentName}" (${versionStr})`);
    return doc;
  },

  async getDownloadUrl(version: DocumentVersion): Promise<string | null> {
    return storageService.createSignedUrl('proposals', version.storagePath, 60 * 10);
  },

  deleteDocument(documentId: string) {
    const docs = loadDocuments();
    const doc = docs.find(d => d.id === documentId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(docs.filter(d => d.id !== documentId)));
    databaseService.queueDelete('proposal_documents', documentId);
    if (doc) activityService.logActivity('User', 'Proposal Deleted', 'proposal', documentId, `Deleted proposal document "${doc.documentName}"`);
  },

  setCurrentVersion(documentId: string, versionId: string): ProposalDocument {
    const docs = loadDocuments();
    const doc = docs.find(d => d.id === documentId);
    if (!doc) throw new Error('Document not found');
    doc.versions.forEach(v => { v.isCurrentVersion = v.id === versionId; });
    doc.currentVersionId = versionId;
    saveDocuments(docs);
    return doc;
  }
};
