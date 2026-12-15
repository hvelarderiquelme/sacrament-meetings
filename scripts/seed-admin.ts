import { sql } from '@vercel/postgres';
import bcrypt from 'bcryptjs';

async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'System Administrator';

  if (!username || !password) {
    console.error('❌ Missing ADMIN_USERNAME or ADMIN_PASSWORD in .env.local');
    process.exit(1);
  }

  try {
    await sql`
      CREATE UNIQUE INDEX IF NOT EXISTS one_admin_only
      ON users (role)
      WHERE role = 'admin';
    `;

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await sql`
      INSERT INTO users (username, password_hash, name, ward_name, role)
      VALUES (${username}, ${passwordHash}, ${name}, NULL, 'admin')
      ON CONFLICT (role) WHERE role = 'admin'
      DO UPDATE SET
        username = EXCLUDED.username,
        password_hash = EXCLUDED.password_hash,
        name = EXCLUDED.name
      RETURNING id, username, name, role;
    `;

    console.log('✅ Single admin user synced:', result.rows[0]);
  } catch (error) {
    console.error('❌ Error seeding admin:', error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

seedAdmin();
