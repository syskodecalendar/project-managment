import { Activity } from '../types';
import { mockActivities } from '../data/mockData';

const STORAGE_KEY = 'syskode_activities_store';
import { databaseService, createDatabaseId } from './databaseService';

function loadActivities(): Activity[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      // fallback
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockActivities));
  return mockActivities;
}

function saveActivities(activities: Activity[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
  databaseService.queueSync(STORAGE_KEY, activities);
}

export const activityService = {
  getActivities(): Activity[] {
    return loadActivities();
  },

  deleteActivity(id: string) {
    const activities = loadActivities().filter(a => a.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
    databaseService.queueDelete('activities', id);
  },

  logActivity(
    user: string,
    action: string,
    relatedRecordType: string,
    relatedRecordId: string,
    description: string
  ): Activity {
    const activities = loadActivities();
    const now = new Date();
    const date = now.toISOString().split('T')[0];
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newActivity: Activity = {
      id: createDatabaseId(),
      user,
      action,
      date,
      time,
      relatedRecordType,
      relatedRecordId,
      description
    };

    activities.unshift(newActivity);
    saveActivities(activities);
    return newActivity;
  }
};
