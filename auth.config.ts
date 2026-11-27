//auth.config.ts
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
    pages: {
        signIn: '/', //use my own login page instead of the defalt
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;

            //Protect all routes under/dashboard
            const isProtected =
            nextUrl.pathname === '/meetings' || 
            nextUrl.pathname.startsWith('/meetings/create') ||
            (nextUrl.pathname.startsWith('/meetings/') && 
            nextUrl.pathname.endsWith('/edit'));

            if (isProtected) {
                if (isLoggedIn) return true;
                return false; //redirect to login
            }

            //Redirect already-logged-n users away from the login page
            if (isLoggedIn && nextUrl.pathname === '/') {
                return Response.redirect(new URL('/meetings', nextUrl));
            }
            return true;
        },
        jwt({token, user}){
            if (user) {
                token.id = user.id
            }
            return token;
        },
        session({ session, token}) {
            if (session.user && token.id) {
                session.user.id = token.id as string;
            }
            return session;
        },
    },
    providers: [], //providers are added in auth.ts
} satisfies NextAuthConfig;