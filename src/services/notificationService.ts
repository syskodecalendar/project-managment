import { NotificationItem } from '../types';
import { mockNotifications } from '../data/mockData';

const STORAGE_KEY = 'syskode_notifications_store';
import { databaseService, createDatabaseId } from './databaseService';

function loadNotifications(): NotificationItem[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch (e) {}
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockNotifications));
  return mockNotifications;
}

function saveNotifications(notifs: NotificationItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notifs));
  databaseService.queueSync(STORAGE_KEY, notifs);
}

export const notificationService = {
  getNotifications(): NotificationItem[] {
    return loadNotifications();
  },

  getUnreadCount(): number {
    return loadNotifications().filter(n => !n.isRead).length;
  },

  markAsRead(id: string) {
    const list = loadNotifications();
    const item = list.find(n => n.id === id);
    if (item) {
      item.isRead = true;
      saveNotifications(list);
    }
  },

  markAllAsRead() {
    const list = loadNotifications();
    list.forEach(n => (n.isRead = true));
    saveNotifications(list);
  }
};
