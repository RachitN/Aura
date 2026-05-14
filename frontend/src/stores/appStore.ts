import { create } from 'zustand';
import type { Profile, Match, Conversation } from '@/types';
import { matchesApi, chatApi } from '@/lib/services';

interface AppState {
  // Picks
  picks: Profile[];
  picksExpiresAt: string | null;
  picksLoading: boolean;
  fetchPicks: () => Promise<void>;

  // Matches
  matches: Match[];
  matchesLoading: boolean;
  fetchMatches: () => Promise<void>;

  // Conversations
  conversations: Conversation[];
  conversationsLoading: boolean;
  fetchConversations: () => Promise<void>;

  // New match celebration
  newMatchProfile: Profile | null;
  setNewMatch: (profile: Profile | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  picks: [],
  picksExpiresAt: null,
  picksLoading: false,
  fetchPicks: async () => {
    set({ picksLoading: true });
    try {
      const { data } = await matchesApi.getPicks();
      set({ picks: data.picks, picksExpiresAt: data.expires_at, picksLoading: false });
    } catch {
      set({ picksLoading: false });
    }
  },

  matches: [],
  matchesLoading: false,
  fetchMatches: async () => {
    set({ matchesLoading: true });
    try {
      const { data } = await matchesApi.getMatches();
      set({ matches: data, matchesLoading: false });
    } catch {
      set({ matchesLoading: false });
    }
  },

  conversations: [],
  conversationsLoading: false,
  fetchConversations: async () => {
    set({ conversationsLoading: true });
    try {
      const { data } = await chatApi.getConversations();
      set({ conversations: data, conversationsLoading: false });
    } catch {
      set({ conversationsLoading: false });
    }
  },

  newMatchProfile: null,
  setNewMatch: (profile) => set({ newMatchProfile: profile }),
}));
