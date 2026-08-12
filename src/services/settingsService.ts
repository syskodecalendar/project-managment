import { CompanySettings } from '../types';
import { mockCompanySettings } from '../data/mockData';

const STORAGE_KEY = 'syskode_company_settings_store';
import { databaseService, createDatabaseId } from './databaseService';

export const settingsService = {
  getSettings(): CompanySettings {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockCompanySettings));
    return mockCompanySettings;
  },

  updateSettings(updates: Partial<CompanySettings>): CompanySettings {
    const current = this.getSettings();
    const updated = { ...current, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    databaseService.queueSync(STORAGE_KEY, updated);
    return updated;
  }
};
