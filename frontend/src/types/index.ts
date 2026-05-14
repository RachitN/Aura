/** Core type definitions for the Aura dating platform */

export interface User {
  id: string;
  email: string;
  is_verified: boolean;
  profile: Profile;
  preference: Preference;
  created_at: string;
}

export interface Profile {
  first_name: string;
  last_name: string;
  date_of_birth: string | null;
  age: number | null;
  gender: string;
  location_city: string;
  location_country: string;
  latitude: number | null;
  longitude: number | null;
  profession: string;
  education: string;
  about: string;
  height_cm: number | null;
  languages: string[];
  religion: string;
  interests: string[];
  lifestyle: Record<string, string>;
  is_profile_complete: boolean;
  photos: Photo[];
  prompts: Prompt[];
  last_active: string;
}

export interface Photo {
  id: string;
  image: string;
  is_primary: boolean;
  order: number;
  created_at: string;
}

export interface Prompt {
  id: string;
  question: string;
  answer: string;
  order: number;
}

export interface Preference {
  preferred_genders: string[];
  age_min: number;
  age_max: number;
  distance_km: number;
  preferred_languages: string[];
  preferred_religions: string[];
}

export interface Match {
  id: string;
  other_profile: Profile;
  compatibility_score: number | null;
  is_active: boolean;
  created_at: string;
}

export interface PicksResponse {
  picks: Profile[];
  expires_at: string;
  refreshes_in_hours: number;
}

export interface Conversation {
  id: string;
  other_profile: Profile;
  last_message: Message | null;
  unread_count: number;
  is_active: boolean;
  created_at: string;
}

export interface Message {
  id: string;
  sender: string;
  content: string;
  is_read: boolean;
  read_at: string | null;
  is_mine: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  type: 'match' | 'message' | 'like' | 'picks' | 'system';
  title: string;
  body: string;
  data: Record<string, unknown>;
  is_read: boolean;
  created_at: string;
}

export interface Plan {
  id: string;
  name: string;
  slug: string;
  description: string;
  price_monthly: number;
  price_yearly: number | null;
  features: string[];
  picks_per_day: number;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}
