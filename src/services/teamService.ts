import { ProjectMember, ResponsibilityMatrixItem, TeamRole } from '../types';
import { mockProjectMembers, mockResponsibilities } from '../data/mockData';
import { activityService } from './activityService';

const MEMBERS_KEY = 'syskode_members_store';
const MATRIX_KEY = 'syskode_matrix_store';
import { databaseService, createDatabaseId } from './databaseService';

function loadMembers(): ProjectMember[] {
  const stored = localStorage.getItem(MEMBERS_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (e) {}
  }
  localStorage.setItem(MEMBERS_KEY, JSON.stringify(mockProjectMembers));
  return mockProjectMembers;
}

function saveMembers(m: ProjectMember[]) {
  localStorage.setItem(MEMBERS_KEY, JSON.stringify(m));
  databaseService.queueSync(MEMBERS_KEY, m);
}

function loadMatrix(): ResponsibilityMatrixItem[] {
  const stored = localStorage.getItem(MATRIX_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (e) {}
  }
  localStorage.setItem(MATRIX_KEY, JSON.stringify(mockResponsibilities));
  return mockResponsibilities;
}

function saveMatrix(m: ResponsibilityMatrixItem[]) {
  localStorage.setItem(MATRIX_KEY, JSON.stringify(m));
  databaseService.queueSync(MATRIX_KEY, m);
}

export const teamService = {
  getAllMembers(): ProjectMember[] {
    return loadMembers();
  },

  getAllMatrix(): ResponsibilityMatrixItem[] {
    return loadMatrix();
  },

  getMembersByProject(projectId: string): ProjectMember[] {
    return loadMembers().filter(m => m.projectId === projectId);
  },

  addMember(
    projectId: string,
    employeeName: string,
    role: TeamRole,
    responsibility: string,
    notes?: string
  ): ProjectMember {
    const members = loadMembers();
    const newMember: ProjectMember = {
      id: createDatabaseId(),
      projectId,
      employeeName,
      role,
      responsibility,
      startDate: new Date().toISOString().split('T')[0],
      status: 'Assigned',
      notes
    };

    members.push(newMember);
    saveMembers(members);

    activityService.logActivity(
      'Project Manager',
      'Team Member Assigned',
      'project',
      projectId,
      `Assigned ${employeeName} as ${role} for project`
    );

    return newMember;
  },

  deleteMember(id: string) {
    const members = loadMembers().filter(m => m.id !== id);
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
    databaseService.queueDelete('project_members', id);
  },

  deleteMatrixItem(id: string) {
    const matrix = loadMatrix().filter(m => m.id !== id);
    localStorage.setItem(MATRIX_KEY, JSON.stringify(matrix));
    databaseService.queueDelete('project_responsibilities', id);
  },

  getMatrixByProject(projectId: string): ResponsibilityMatrixItem[] {
    const items = loadMatrix().filter(m => m.projectId === projectId);
    if (items.length > 0) return items;

    // Standard default matrix
    const defaults = [
      'Client Communication', 'Project Management', 'UI/UX Design',
      'Frontend Development', 'Backend Development', 'Domain & DNS',
      'Hosting Setup', 'SSL Certificate', 'Payment Gateway Integration',
      'QA Testing', 'Backups & Recovery', 'Client Training'
    ];

    return defaults.map((resp, i) => ({
      id: createDatabaseId(),
      projectId,
      responsibility: resp,
      primaryOwner: i % 2 === 0 ? 'Aswin Kumar' : 'Mohammed Hassan',
      backupOwner: 'Jerin Varghese',
      status: 'Assigned'
    }));
  },

  updateMatrixItem(id: string, updates: Partial<ResponsibilityMatrixItem>): ResponsibilityMatrixItem {
    const matrix = loadMatrix();
    const idx = matrix.findIndex(m => m.id === id);
    if (idx === -1) {
      // create new item if doesn't exist
      const newItem: ResponsibilityMatrixItem = {
        id,
        projectId: updates.projectId || (() => { throw new Error('A project is required for a responsibility item.'); })(),
        responsibility: updates.responsibility || 'Custom Responsibility',
        primaryOwner: updates.primaryOwner || 'Aswin Kumar',
        backupOwner: updates.backupOwner,
        status: updates.status || 'Assigned'
      };
      matrix.push(newItem);
      saveMatrix(matrix);
      return newItem;
    }

    matrix[idx] = { ...matrix[idx], ...updates };
    saveMatrix(matrix);
    return matrix[idx];
  }
};
