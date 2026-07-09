/**
 * Data access layer (repository pattern).
 *
 * This is the seam between the UI and wherever data actually lives. Today the
 * only implementation is `LocalRepository` (mock data + localStorage). When the
 * backend is ready, add a `SupabaseRepository` that implements the same
 * `MeshRepository` interface and `getRepository()` will return it automatically
 * based on env configuration — no component changes required.
 */

import type { MeshedChat, UserGroup, UserProfile } from '../types';
import { mockGroups, type GroupData } from '../data/mockGroups';
import { storage, StorageKeys } from './storage';
import { activeBackend } from './config';

export interface MeshRepository {
  readonly backend: 'local' | 'supabase';

  getDiscoveryGroups(): Promise<GroupData[]>;

  getUserGroups(): Promise<UserGroup[] | null>;
  saveUserGroups(groups: UserGroup[]): Promise<void>;

  getUserProfile(): Promise<UserProfile | null>;
  saveUserProfile(profile: UserProfile): Promise<void>;

  getMeshedChats(): Promise<MeshedChat[] | null>;
  saveMeshedChats(chats: MeshedChat[]): Promise<void>;
}

/**
 * Local implementation: discovery feed comes from bundled mock data, everything
 * user-owned is read from / written to localStorage. Returning `null` for the
 * user-owned getters signals "no persisted value yet, use the in-code default".
 */
class LocalRepository implements MeshRepository {
  readonly backend = 'local' as const;

  async getDiscoveryGroups(): Promise<GroupData[]> {
    return mockGroups;
  }

  async getUserGroups(): Promise<UserGroup[] | null> {
    return storage.get<UserGroup[] | null>(StorageKeys.userGroups, null);
  }

  async saveUserGroups(groups: UserGroup[]): Promise<void> {
    storage.set(StorageKeys.userGroups, groups);
  }

  async getUserProfile(): Promise<UserProfile | null> {
    return storage.get<UserProfile | null>(StorageKeys.userProfile, null);
  }

  async saveUserProfile(profile: UserProfile): Promise<void> {
    storage.set(StorageKeys.userProfile, profile);
  }

  async getMeshedChats(): Promise<MeshedChat[] | null> {
    return storage.get<MeshedChat[] | null>(StorageKeys.meshedChats, null);
  }

  async saveMeshedChats(chats: MeshedChat[]): Promise<void> {
    storage.set(StorageKeys.meshedChats, chats);
  }
}

/**
 * Placeholder for the future Supabase-backed implementation. Left as a stub so
 * the wiring is obvious; fill it in when the schema in supabase/migrations is
 * deployed. See supabase/README.md.
 */
// class SupabaseRepository implements MeshRepository { ... }

let repository: MeshRepository | null = null;

export function getRepository(): MeshRepository {
  if (repository) return repository;

  switch (activeBackend) {
    case 'supabase':
      // TODO: return new SupabaseRepository() once implemented.
      // Falls back to local until then so the app never breaks.
      repository = new LocalRepository();
      break;
    case 'local':
    default:
      repository = new LocalRepository();
      break;
  }

  return repository;
}
