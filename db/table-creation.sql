-- Creates the users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  "passwordHash" TEXT NOT NULL,
  name TEXT,
  "wardName" TEXT,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Links sacrament_meetings to the user who created them
-- (Change sacrament_meetings to "sacramentMeetings" if your table uses camelCase)
ALTER TABLE meetings
ADD COLUMN IF NOT EXISTS "userId" INTEGER REFERENCES users(id) ON DELETE CASCADE;

-- 1. Insert a default user (will receive id = 1 if the table is empty)
-- Note: Replace the placeholder hash once your register/hash helper is built, or update it later
INSERT INTO users (username, "passwordHash", name, "wardName")
VALUES (
  'clerk',
  '$2a$10$placeholderHashThatWillBeReplacedLater123456789012345',
  'Ward Clerk',
  '1st Ward'
)
ON CONFLICT (username) DO NOTHING;

-- 3. Assign all existing meetings to your default user
UPDATE meetings
SET "userId" = (SELECT id FROM users WHERE username = 'clerk')
WHERE "userId" IS NULL;

-- 4. Lock the column so all future meetings require a "userId"
ALTER TABLE meetings
ALTER COLUMN "userId" SET NOT NULL;

--pasword hashing update
UPDATE users
SET "passwordHash" = '$2b$10$L6LTP7vDRLiX1eTDc4bptunWtPpYrMSAI.4Lg.gn1dzmohpYytboK'
WHERE username = 'clerk';
