import type { DefaultSession } from "next-auth";
import type { UserRole } from "@/lib/types";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      ward_name: string | null;
      must_change_password: boolean;
    } & DefaultSession["user"];
  }

  interface User {
    role: UserRole;
    ward_name: string | null;
    must_change_password: boolean;
  }
}

declare module "@auth/core/types" {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      ward_name: string | null;
      must_change_password: boolean;
    } & DefaultSession["user"];
  }

  interface User {
    role: UserRole;
    ward_name: string | null;
    must_change_password: boolean;
  }
}

declare module "@auth/core/adapters" {
  interface AdapterUser {
    role: UserRole;
    ward_name: string | null;
    must_change_password: boolean;
  }
}
