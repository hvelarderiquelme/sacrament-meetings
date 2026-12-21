/**
 * Database access helpers for admin user management.
 * Handles creating non-admin accounts (with forced initial password reset),
 * deleting non-admin users, and querying sanitized user records without password hashes.
 */

import { sql } from "@vercel/postgres";
import { connection } from "next/server";
import type { User } from "@/types/users";

export type UserInput = Omit<User, "id" | "created_at" | "must_change_password">;

export async function createUserInDb(data: UserInput): Promise<void> {
    await connection();

    await sql`
        INSERT INTO users (
            username,
            password_hash,
            name,
            ward_name,
            role,
            must_change_password
        ) VALUES (
            ${data.username},
            ${data.password_hash},
            ${data.name},
            ${data.ward_name},
            ${data.role},
            ${true}
        )
    `;
}

export async function deleteUserInDb(id: string): Promise<void> {
    await connection();
    await sql`
        DELETE FROM users
        WHERE id = ${id}
        AND role != 'admin'
    `;
}

export type SafeUser = Omit<User, "password_hash">;

export async function getAllUsers(): Promise<SafeUser[]> {
  await connection();
  const { rows } = await sql<SafeUser>`
    SELECT id, username, name, ward_name, role, must_change_password, created_at
    FROM users
    WHERE role != 'admin'
    ORDER BY created_at DESC
  `;
  return rows;
}
