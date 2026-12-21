/** admin.ts
 * Server Actions for Admin user management (creating and deleting bishopric accounts).
 * Enforces strict admin-only authorization and bcrypt password hashing.
 */
"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { createUserInDb, deleteUserInDb } from "@/lib/admin-db";
import { userSchema, AdminUserState, parseRawUserFormData } from "@/lib/schemas/admin";

export async function createUser( 
    prevState: AdminUserState, 
    formData: FormData
): Promise<AdminUserState> {

    const session = await auth();
    if (!session?.user.id || session.user.role !== "admin" ) {
        return { 
      message: "Unauthorized: You must be an admin to create a bishopric member.",
    };
    }

    const rawData = parseRawUserFormData(formData);
    const validateFields = userSchema.safeParse(rawData);

    if(!validateFields.success){
        return {
            errors: validateFields.error.flatten().fieldErrors,
            message: "Missing or invalid fields. Failed to create bishopric member.",
        }
    }

    const UserData = validateFields.data;

    try {
        const hashedPassword = await bcrypt.hash(UserData.password, 12);
        await createUserInDb({
            username: UserData.username,
            password_hash: hashedPassword,
            name: UserData.name,
            ward_name: UserData.ward_name,
            role: UserData.role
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
          username: [`Username "${UserData.username}" is already taken.`],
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
        message: `Account for ${UserData.name} created successfully.`,
  };
}

export async function deleteUser(id: string): Promise<void> {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "admin") {
    throw new Error("Unauthorized: Only an admin can delete a bishopric member.");
  }

  if (id === session.user.id) {
    throw new Error("You cannot delete your own admin account.");
  }

  try {
    await deleteUserInDb(id);
  } catch (error) {
    console.error(`Error deleting bishopric member ${id}:`, error);
    throw new Error("Database Error: Failed to delete bishopric member.");
  }

  revalidatePath("/admin");
}