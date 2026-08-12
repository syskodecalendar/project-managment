import { AppPermission, UserProfile, UserRole } from '../types';
import { authService } from './authService';
import { isSupabaseConfigured } from './supabaseClient';
import { getDefaultPermissions } from './permissionService';

export interface EmployeeInput {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  department?: string;
  phone?: string;
  jobTitle?: string;
  employeeCode?: string;
  status?: 'Active' | 'Inactive';
  permissions?: AppPermission[];
  permissionsCustomized?: boolean;
}

async function apiRequest(path: string, init: RequestInit = {}) {
  const token = await authService.getAccessToken();
  const headers = new Headers(init.headers || {});
  headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(path, { ...init, headers });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload?.error || `Request failed (${response.status})`);
  return payload;
}

export const employeeService = {
  async list(): Promise<UserProfile[]> {
    if (!isSupabaseConfigured) return authService.getAllProfiles();
    const payload = await apiRequest('/api/admin/users');
    const users = (payload.users || []) as UserProfile[];
    authService.cacheProfiles(users);
    return users;
  },

  async create(input: EmployeeInput): Promise<UserProfile> {
    if (!isSupabaseConfigured) {
      const user: UserProfile = {
        id: `demo-${Date.now()}`,
        name: input.name,
        email: input.email,
        role: input.role,
        department: input.department,
        phone: input.phone,
        jobTitle: input.jobTitle,
        employeeCode: input.employeeCode,
        status: input.status || 'Active',
        permissions: input.permissionsCustomized ? input.permissions : getDefaultPermissions(input.role),
        permissionsCustomized: Boolean(input.permissionsCustomized)
      };
      const all = [user, ...authService.getAllProfiles()];
      authService.cacheProfiles(all);
      return user;
    }
    const payload = await apiRequest('/api/admin/users', { method: 'POST', body: JSON.stringify(input) });
    await this.list();
    return payload.user as UserProfile;
  },

  async update(profileId: string, input: Partial<EmployeeInput>): Promise<UserProfile> {
    if (!isSupabaseConfigured) {
      const all = authService.getAllProfiles();
      const idx = all.findIndex(u => u.id === profileId);
      if (idx < 0) throw new Error('Employee not found');
      all[idx] = { ...all[idx], ...input } as UserProfile;
      authService.cacheProfiles(all);
      return all[idx];
    }
    const payload = await apiRequest(`/api/admin/users/${profileId}`, { method: 'PATCH', body: JSON.stringify(input) });
    await this.list();
    return payload.user as UserProfile;
  },

  async remove(profileId: string): Promise<void> {
    if (!isSupabaseConfigured) {
      authService.cacheProfiles(authService.getAllProfiles().filter(u => u.id !== profileId));
      return;
    }
    await apiRequest(`/api/admin/users/${profileId}`, { method: 'DELETE' });
    await this.list();
  },

  async resetPassword(profileId: string, password: string): Promise<void> {
    await this.update(profileId, { password });
  }
};
