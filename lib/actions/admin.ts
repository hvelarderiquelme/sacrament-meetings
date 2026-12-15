/**
 * Server Actions for Admin user management (creating and deleting bishopric accounts).
 * Enforces strict admin-only authorization and bcrypt password hashing.
 */
"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { createBishopricMemberInDb, deleteBishopricMemberInDb } from "@/lib/admin-db";
import { userSchema, AdminUserState, parseRawBishopricMemberFormData } from "@/lib/schemas/admin";

export async function createBishopricMember( 
    prevState: AdminUserState, 
    formData: FormData
): Promise<AdminUserState> {

    const session = await auth();
    if (!session?.user.id || session.user.role !== "admin" ) {
        return { 
      message: "Unauthorized: You must be an admin to create a bishopric member.",
    };
    }

    const rawData = parseRawBishopricMemberFormData(formData);
    const validateFields = userSchema.safeParse(rawData);

    if(!validateFields.success){
        return {
            errors: validateFields.error.flatten().fieldErrors,
            message: "Missing or invalid fields. Failed to create bishopric member.",
        }
    }

    const inputData = validateFields.data;

    try {
        const hashedPassword = await bcrypt.hash(inputData.password, 12);
        await createBishopricMemberInDb({
            username: inputData.username,
            password_hash: hashedPassword,
            name: inputData.name,
            ward_name: inputData.ward_name,
            role: inputData.role,
        });
    } catch (error) {
        console.error("Error creating bishopric member:", error);
        if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "23505"
    ) {
      return {
        errors: {
          username: [`Username "${inputData.username}" is already taken.`],
        },
        message: "Duplicate username. Please choose a different username.",
      };
    }
    return {
      message: "Database Error: Failed to create bishopric member.",
    };
  }

    revalidatePath("/admin");
    return {
        success: true,
        message: `Account for ${inputData.name} created successfully.`,
  };
}

export async function deleteBishopricMember(id: string): Promise<void> {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "admin") {
    throw new Error("Unauthorized: Only an admin can delete a bishopric member.");
  }

  if (id === session.user.id) {
    throw new Error("You cannot delete your own admin account.");
  }

  try {
    await deleteBishopricMemberInDb(id);
  } catch (error) {
    console.error(`Error deleting bishopric member ${id}:`, error);
    throw new Error("Database Error: Failed to delete bishopric member.");
  }

  revalidatePath("/admin");
}