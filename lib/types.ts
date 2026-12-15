/*types*/
export type MeetingType = "testimony" | "regular" | "stake" | "general" | "special";

export interface Hymn {
  number: number;
  title: string;
}

export interface Speaker {
  name: string;
  topic: string;
  type: 'speaker' | 'musical-number';
}

export interface BusinessItem {
  description: string;
  calling?: string;
  name: string;
  officiator?: string;
}

export interface SacramentMeeting {
  id: number;
  user_id: string; //Links to users.id(UUID)
  date: string; // Note: @vercel/postgres returns DATE columns as JS Date objects or ISO strings depending on config
  meeting_type: MeetingType;
  presiding: string;
  conducting: string;
  announcements: string[];
  opening_hymn: Hymn;
  opening_prayer: string;
  ward_business: BusinessItem[];
  stake_business: boolean;
  sacrament_hymn: Hymn;
  speakers: Speaker[];
  closing_hymn: Hymn;
  closing_prayer: string;
}

export type UserRole = 'admin' | 'bishopric';

export interface User {
  id: string;
  username: string;
  password_hash: string;
  name: string | null;
  ward_name: string | null;
  role: UserRole;
  created_at: Date;
  must_change_password: boolean;
}
