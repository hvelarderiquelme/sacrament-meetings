// auth.ts (project root)
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authConfig } from './auth.config';
import { getUserByUsername } from '@/lib/meetings-db';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = z
          .object({
            username: z.string().min(3),
            password: z.string().min(6),
          })
          .safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        const { username, password } = parsed.data;
        const user = await getUserByUsername(username);
        if (!user) return null;

        const passwordsMatch = await bcrypt.compare(password, user.password_hash);
        if (passwordsMatch) {
          return {
            id: String(user.id),
            name: user.name,
            username: user.username,
            role: user.role,
            ward_name: user.ward_name,
            must_change_password: user.must_change_password,
          };
        }

        return null;
      },
    }),
  ],
});