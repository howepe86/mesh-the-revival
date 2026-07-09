/**
 * Centralized domain types.
 *
 * Historically these types lived scattered across component files. This module
 * re-exports the canonical ones and defines the shapes that were previously
 * inline (UserProfile, MeshedChat) so the future data layer / DB schema has a
 * single source of truth to map against.
 */

export type { ProfileData, LinkedApp } from '../components/ProfileDetailView';
export type { UserGroup } from '../components/GroupSelector';
export type { FilterState } from '../components/FilterBar';
export type { GroupData } from '../data/mockGroups';

/** The signed-in user's own profile (was inline in App.tsx). */
export interface UserProfile {
  name: string;
  firstName: string;
  username: string;
  age: number;
  birthday: string;
  gender: string;
  location: string;
  hometown: string;
  occupation: string;
  school: string;
  organization: string;
  verified: boolean;
  mainImage: string;
  gallery: string[];
  interests: string[];
  favoriteActivities: string[];
  recentActivity: string;
  groupAffiliations: string[];
  mutualConnections: number;
  spotifyLink: string;
  instagramHandle: string;
  linkedApps: {
    beli: boolean;
    instagram: boolean;
    tiktok: boolean;
    strava: boolean;
    bereal: boolean;
    linkedin: boolean;
    venmo: boolean;
    snapchat: boolean;
    spotify: boolean;
  };
}

/** A "meshed" conversation between two groups (was inline in ChatTab.tsx). */
export interface MeshedChat {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  members: string[];
  meshedDate: string;
  meshedWith: {
    groupName: string;
    members: string[];
  };
  status: 'active' | 'archived';
}
