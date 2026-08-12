import { Project, ProjectStatusLog } from '../types';
import { databaseService, createDatabaseId } from './databaseService';

const STORAGE_KEY = 'syskode_project_status_logs_store';

function loadLogs(): ProjectStatusLog[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (_) {}
  localStorage.setItem(STORAGE_KEY, '[]');
  return [];
}

function saveLogs(logs: ProjectStatusLog[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  databaseService.queueSync(STORAGE_KEY, logs);
}

export const projectStatusService = {
  getByProject(projectId: string): ProjectStatusLog[] {
    return loadLogs()
      .filter(item => item.projectId === projectId)
      .sort((a, b) => new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime());
  },

  add(project: Project, changedBy: string, previous?: Project, note?: string): ProjectStatusLog {
    const logs = loadLogs();
    const item: ProjectStatusLog = {
      id: createDatabaseId(),
      projectId: project.id,
      projectStatus: project.projectStatus,
      manualStatus: project.manualStatus,
      progressPercentage: project.progressPercentage ?? 0,
      changedBy: changedBy || 'System',
      changedAt: new Date().toISOString(),
      previousProjectStatus: previous?.projectStatus,
      previousManualStatus: previous?.manualStatus,
      note
    };
    logs.unshift(item);
    saveLogs(logs);
    return item;
  },

  delete(id: string) {
    const logs = loadLogs().filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    databaseService.queueDelete('project_status_logs', id);
  }
};
