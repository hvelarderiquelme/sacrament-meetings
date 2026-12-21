import { User } from '@/types/users';
import { sql } from '@vercel/postgres';

/*** Get User by username */
export async function getUserByUsername(username: string): Promise<User | undefined>{
  try{
    const data = await sql<User>`
    SELECT id, name, username, password_hash, ward_name, role, created_at, must_change_password
    FROM users
    WHERE username = ${username}
    `;
    return data.rows[0];
  }catch(error){
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  }
  
}

