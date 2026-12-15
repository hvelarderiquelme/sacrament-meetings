/*auth.config.ts*/
import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/', // use my own login page instead of the default
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const role = auth?.user?.role;
      const { pathname } = nextUrl;
      const mustChangePassword = auth?.user?.must_change_password;

      const isAdminRoute = pathname.startsWith('/admin');
      const changePasswordRoute = pathname.startsWith('/change-password');
      const isBishopricRoute =
        pathname === '/meetings' ||
        pathname.startsWith('/meetings/create') ||
        (pathname.startsWith('/meetings/') && pathname.endsWith('/edit'));

      //Change password route
      if (changePasswordRoute){
        if(!isLoggedIn) return false;  
      return true;
      }

      if(isLoggedIn && mustChangePassword){
        return Response.redirect(new URL('/change-password', nextUrl));//redirect to change password
      }
      
      // Admin routes. Only admins can access these routes
      if (isAdminRoute) {
        if (!isLoggedIn) return false; // redirect to login
        if (role !== 'admin') {
          return Response.redirect(new URL('/meetings', nextUrl)); // redirect to meetings page
        }
        return true;
      }

      // Bishopric routes. Only bishopric members can access these routes
      if (isBishopricRoute) {
        if (!isLoggedIn) return false;
        if (role !== 'bishopric') {
          return Response.redirect(new URL('/admin', nextUrl)); // redirect to admin page
        }
        return true;
      }

      // Redirect already-logged-in users away from the login page to their role-specific dashboard
      if (isLoggedIn && pathname === '/') {
        const destination = role === 'admin' ? '/admin' : '/meetings';
        return Response.redirect(new URL(destination, nextUrl));
      }

      return true;
    },
    jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.ward_name = user.ward_name;
        token.must_change_password = user.must_change_password;
      }
      if ( trigger === 'update' && typeof session?.must_change_password === 'boolean') {
        token.must_change_password = session.must_change_password;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        if (token.id) session.user.id = token.id as string;
        if (token.role) session.user.role = token.role as 'admin' | 'bishopric';
        if (token.ward_name) session.user.ward_name = token.ward_name as string | null;
        if (typeof token.must_change_password === 'boolean') {
          session.user.must_change_password = token.must_change_password;
        }
      }
      return session;
    },
  },
  providers: [], // providers are added in auth.ts
};
