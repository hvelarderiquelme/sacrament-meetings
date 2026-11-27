//auth.ts (project root)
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
                    .object({ username: z.string().min(3), password: z.string().min(6)})
                    .safeParse(credentials);

                if (!parsed.success) {
                    console.log('1. Zod validation failed:', parsed.error);
                    return null;
                }
                
                const { username, password} = parsed.data;
                const user = await getUserByUsername(username);
                console.log('2. User from DB:', user); //checks if user is undefined or missing password hash
                if (!user) return null

                const passwordsMatch = await bcrypt.compare(password, user.passwordHash);
                console.log('3. Password match:', passwordsMatch);
                if(passwordsMatch) {
                    return {
                        ...user,
                        id: String(user.id),
                    };
                }        

                return null;
            },
        }),
    ],
});
