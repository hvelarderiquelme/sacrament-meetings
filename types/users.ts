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
