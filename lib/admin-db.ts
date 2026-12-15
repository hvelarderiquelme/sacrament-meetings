import { sql } from "@vercel/postgres";
import { connection } from "next/server";
import type { User } from "@/lib/types";

export type BishopricUserInput = Omit<User, "id" | "created_at">;

export async function createBishopricMemberInDb(data: BishopricUserInput): Promise<void> {
    await connection();

    await sql`
        INSERT INTO users (
            username,
            password_hash,
            name,
            ward_name,
            role
        ) VALUES (
            ${data.username},
            ${data.password_hash},
            ${data.name},
            ${data.ward_name},
            ${data.role}
        )
    `;
}

export async function deleteBishopricMemberInDb(id: string): Promise<void> {
    await connection();
    await sql`
        DELETE FROM users
        WHERE id = ${id}
        AND role = 'bishopric'
    `;
}

export type SafeUser = Omit<User, "password_hash">;

export async function getAllBishopricMembers(): Promise<SafeUser[]> {
  await connection();
  const { rows } = await sql<SafeUser>`
    SELECT id, username, name, ward_name, role, created_at
    FROM users
    WHERE role = 'bishopric'
    ORDER BY created_at DESC
  `;
  return rows;
}
