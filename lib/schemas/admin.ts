/**
 * Validation schemas, form state types, and raw FormData parsing helpers
 * for Sacrament Meeting creation and update forms.
 *
 * NOTE: Keep this module free of `"use server"` so synchronous helpers
 * and Zod schema objects can be safely imported by Server Actions and forms.
 */

import { z } from "zod";

export type AdminUserState = {
    errors?: {
        username?: string[];
        password?: string[];
        name?: string[];
        ward_name?: string[];
        role?: string[];
    };
    message?: string | null;
    success?: boolean;
};

export const userSchema = z.object({
    username: z
        .string()
        .trim()
        .min(3, "Username must be at least 3 characters long")
        .max(50),
    password: z
        .string()
        .min(6, "Password must be at least 6 characters long")
        .max(100),
    name: z
        .string()
        .trim()
        .min(2, "Full name is required")
        .max(100),
    ward_name: z
        .string()
        .trim()
        .min(2, "Ward name is required")
        .max(100),
    role: z.literal("bishopric"),
});

export function parseRawBishopricMemberFormData(formData: FormData) {
    return {
        username: formData.get("username") as string,
        password: formData.get("password") as string,
        name: formData.get("name") as string,
        ward_name: formData.get("ward_name") as string,
        role: "bishopric" as const,
    };
}



