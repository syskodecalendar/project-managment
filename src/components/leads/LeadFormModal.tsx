import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Lead, PriorityLevel } from '../../types';
import { authService } from '../../services/authService';

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead?: Lead | null;
  onSave: (leadData: any) => void;
}

export const LeadFormModal: React.FC<LeadFormModalProps> = ({
  isOpen,
  onClose,
  lead,
  onSave
}) => {
  const salesUsers = authService.getAllProfiles().filter(u => u.status !== 'Inactive' && ['Admin','Management','Sales'].includes(u.role));
  const [formData, setFormData] = useState({
    leadName: '',
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    whatsApp: '',
    country: 'Bahrain',
    leadSource: 'Inbound Website',
    industry: 'Trading & Retail',
    serviceInterested: 'Website Development',
    estimatedProjectValue: 5000,
    currency: 'BHD',
    assignedSalesperson: 'Rashid Mahmood',
    priority: 'High' as PriorityLevel,
    status: 'New Lead',
    customStatus: '',
    notes: ''
  });

  useEffect(() => {
    if (lead) {
      setFormData({
        leadName: lead.leadName || '',
        companyName: lead.companyName || '',
        contactPerson: lead.contactPerson || '',
        email: lead.email || '',
        phone: lead.phone || '',
        whatsApp: lead.whatsApp || '',
        country: lead.country || 'Bahrain',
        leadSource: lead.leadSource || 'Inbound Website',
        industry: lead.industry || 'Trading & Retail',
        serviceInterested: lead.serviceInterested || 'Website Development',
        estimatedProjectValue: lead.estimatedProjectValue || 5000,
        currency: lead.currency || 'BHD',
        assignedSalesperson: lead.assignedSalesperson || 'Rashid Mahmood',
        priority: lead.priority || 'High',
        status: lead.status || 'New Lead',
        customStatus: lead.customStatus || '',
        notes: lead.notes || ''
      });
    } else {
      setFormData({
        leadName: '',
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        whatsApp: '',
        country: 'Bahrain',
        leadSource: 'Inbound Website',
        industry: 'Trading & Retail',
        serviceInterested: 'Website Development',
        estimatedProjectValue: 5000,
        currency: 'BHD',
        assignedSalesperson: 'Rashid Mahmood',
        priority: 'High',
        status: 'New Lead',
        customStatus: '',
        notes: ''
      });
    }
  }, [lead, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={lead ? `Edit Lead: ${lead.leadId}` : 'Create New Lead'}
      subtitle="Fill in client details, estimated value, priority, and sales status."
      maxWidth="3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Lead Title / Project Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Al Reef E-commerce Platform"
              value={formData.leadName}
              onChange={e => setFormData({ ...formData, leadName: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Company Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Al Reef Trading W.L.L."
              value={formData.companyName}
              onChange={e => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Contact Person *
            </label>
            <input
              type="text"
              required
              placeholder="Yousif Al-Hamad"
              value={formData.contactPerson}
              onChange={e => setFormData({ ...formData, contactPerson: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Email *
            </label>
            <input
              type="email"
              required
              placeholder="yousif@alreef.bh"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Phone / Mobile *
            </label>
            <input
              type="text"
              required
              placeholder="+973 1700 0000"
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Service Interested *
            </label>
            <select
              value={formData.serviceInterested}
              onChange={e => setFormData({ ...formData, serviceInterested: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option>Website Development</option>
              <option>E-commerce Development</option>
              <option>Mobile Applications</option>
              <option>Custom Software</option>
              <option>Zoho Implementation</option>
              <option>ERP Systems</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Est. Project Value (BHD)
            </label>
            <input
              type="number"
              value={formData.estimatedProjectValue}
              onChange={e => setFormData({ ...formData, estimatedProjectValue: Number(e.target.value) })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Assigned Sales Rep
            </label>
            <select
              value={formData.assignedSalesperson}
              onChange={e => setFormData({ ...formData, assignedSalesperson: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {salesUsers.map(u => <option key={u.id} value={u.name}>{u.name} — {u.role}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Status
            </label>
            <select
              value={formData.status}
              onChange={e => setFormData({ ...formData, status: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="New Lead">New Lead</option>
              <option value="Contacted">Contacted</option>
              <option value="Follow-up Required">Follow-up Required</option>
              <option value="Push to Meeting">Push to Meeting</option>
              <option value="Meeting Scheduled">Meeting Scheduled</option>
              <option value="Meeting Completed">Meeting Completed</option>
              <option value="Requirement Gathering">Requirement Gathering</option>
              <option value="Proposal Preparing">Proposal Preparing</option>
              <option value="Proposal Sent">Proposal Sent</option>
              <option value="Waiting for Client">Waiting for Client</option>
              <option value="Negotiation">Negotiation</option>
              <option value="Won">Won</option>
              <option value="Lost">Lost</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Custom Sub-status / Remark
            </label>
            <input
              type="text"
              placeholder="e.g. Waiting for technical proposal signoff"
              value={formData.customStatus}
              onChange={e => setFormData({ ...formData, customStatus: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Priority
            </label>
            <select
              value={formData.priority}
              onChange={e => setFormData({ ...formData, priority: e.target.value as PriorityLevel })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Notes & Key Client Background
          </label>
          <textarea
            rows={3}
            value={formData.notes}
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Key requirement details, budget constraints, decision maker info..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <div className="pt-3 flex justify-end space-x-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-blue-700"
          >
            Save Lead
          </button>
        </div>
      </form>
    </Modal>
  );
};
