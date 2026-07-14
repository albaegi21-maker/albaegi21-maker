export type LocationType = 'plastic' | 'smart' | 'bin' | 'center';

export interface RecyclingLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  type: LocationType;
  address: string;
  pointsAwarded: number;
  description: string;
  hasCheckedIn?: boolean;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  points: number;
  completed: boolean;
  type: 'daily' | 'weekly';
}

export interface Coupon {
  id: string;
  title: string;
  category: string;
  pointsCost: number;
  image: string;
  description: string;
}

export interface UserStats {
  points: number;
  recyclingCount: number;
  carbonSaved: number; // kg CO2
  badgeCount: number;
  level: string;
  streak: number;
  todayScore: number; // Max 100
}

export interface RankingUser {
  rank: number;
  name: string;
  points: number;
  university: string;
  isMe?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  imageUrl?: string;
}
