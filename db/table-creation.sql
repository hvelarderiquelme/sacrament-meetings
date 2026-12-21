-- 1. Wipe existing tables and start fresh
DROP TABLE IF EXISTS meetings CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 2. Create users table with UUID primary key
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT,
  ward_name TEXT,
  role TEXT NOT NULL DEFAULT 'bishopric' CHECK (role IN ('admin', 'bishopric')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 3. Create meetings table referencing users(id) as UUID
CREATE TABLE meetings (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  meeting_type TEXT NOT NULL DEFAULT 'regular',
  presiding TEXT NOT NULL,
  conducting TEXT NOT NULL,
  announcements JSONB NOT NULL DEFAULT '[]'::jsonb,
  opening_hymn JSONB NOT NULL,
  opening_prayer TEXT NOT NULL,
  ward_business JSONB NOT NULL DEFAULT '[]'::jsonb,
  stake_business BOOLEAN NOT NULL DEFAULT FALSE,
  sacrament_hymn JSONB NOT NULL,
  speakers JSONB NOT NULL DEFAULT '[]'::jsonb,
  closing_hymn JSONB NOT NULL,
  closing_prayer TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

--Alter table to add new column for users
ALTER TABLE users ADD COLUMN must_change_password BOOLEAN NOT NULL DEFAULT FALSE;