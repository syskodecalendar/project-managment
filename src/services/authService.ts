import { UserProfile, UserRole, AppPermission } from '../types';
import { mockProfiles } from '../data/mockData';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const CURRENT_USER_KEY = 'syskode_current_user';

function defaultUser(): UserProfile {
  return mockProfiles[0] || {
    id: 'usr-1',
    name: 'Syskode Admin',
    email: 'admin@syskode.com',
    role: 'Admin',
    department: 'Management'
  };
}

function mapProfile(row: any): UserProfile {
  return {
    id: row.id,
    userId: row.user_id || undefined,
    name: row.name,
    email: row.email,
    role: row.role,
    avatar: row.avatar_url || undefined,
    department: row.department || undefined,
    phone: row.phone || undefined,
    jobTitle: row.job_title || undefined,
    employeeCode: row.employee_code || undefined,
    status: row.status || 'Active',
    permissions: Array.isArray(row.permissions) ? row.permissions as AppPermission[] : [],
    permissionsCustomized: Boolean(row.permissions_customized)
  };
}

export const authService = {
  getCurrentUser(): UserProfile {
    const stored = localStorage.getItem(CURRENT_USER_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object' && parsed.role && parsed.name) {
          return parsed as UserProfile;
        }
      } catch (_) {}
    }
    return defaultUser();
  },

  setCurrentUser(user: UserProfile) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  },

  async loadAuthenticatedProfile(): Promise<UserProfile | null> {
    if (!isSupabaseConfigured || !supabase) return this.getCurrentUser();
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;
    if (!user) return null;

    let { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (error) throw error;

    if (!profile) {
      const fallbackName = user.user_metadata?.name || user.email?.split('@')[0] || 'Syskode User';
      const inserted = await supabase
        .from('profiles')
        .insert({
          user_id: user.id,
          name: fallbackName,
          email: user.email || `${user.id}@local.invalid`,
          role: 'Sales'
        })
        .select('*')
        .single();
      if (inserted.error) throw inserted.error;
      profile = inserted.data;
    }

    const mapped = mapProfile(profile);
    if (mapped.status === 'Inactive') {
      await supabase.auth.signOut();
      throw new Error('This employee account is inactive. Contact an administrator.');
    }
    this.setCurrentUser(mapped);
    return mapped;
  },

  switchRole(role: UserRole): UserProfile {
    const existing = this.getCurrentUser();
    // In live Supabase mode, roles come from the database/profile and cannot be
    // escalated from the browser UI. Role switching remains available in demo mode.
    if (isSupabaseConfigured) return existing;

    const matchedProfile = mockProfiles.find(p => p.role === role);
    const updated: UserProfile = matchedProfile ? { ...matchedProfile } : { ...existing, role };
    this.setCurrentUser(updated);
    return updated;
  },

  async login(email: string, password: string): Promise<UserProfile> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const profile = await this.loadAuthenticatedProfile();
      if (!profile) throw new Error('Unable to load user profile after login.');
      return profile;
    }

    const found = mockProfiles.find(p => p.email.toLowerCase() === email.toLowerCase());
    const user: UserProfile = found || {
      id: `usr-custom-${Date.now()}`,
      name: email.split('@')[0] || 'Syskode User',
      email,
      role: 'Management',
      department: 'Operations'
    };
    this.setCurrentUser(user);
    return user;
  },

  async logout() {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getAllProfiles(): UserProfile[] {
    const cached = localStorage.getItem('syskode_profiles_cache');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed)) return parsed;
      } catch (_) {}
    }
    return mockProfiles;
  },

  cacheProfiles(profiles: UserProfile[]) {
    localStorage.setItem('syskode_profiles_cache', JSON.stringify(profiles));
  },

  async getAccessToken(): Promise<string | null> {
    if (!isSupabaseConfigured || !supabase) return null;
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token || null;
  }
};
