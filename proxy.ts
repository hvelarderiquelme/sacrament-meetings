//proxy.ts project root

import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export default NextAuth(authConfig).auth;

export const config = {
    //Rns all the routes except api routes, stsatic files, and images
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}