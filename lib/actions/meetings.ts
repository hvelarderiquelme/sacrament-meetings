/**
 * Server Actions for creating, updating, and deleting Sacrament Meetings.
 * Enforces authentication and strict bishopric-only role authorization
 * to protect confidential ward program data.
 */

"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth"
import {
  createMeetingInDb,
  updateMeetingInDb,
  deleteMeetingFromDb,
} from "@/lib/meetings-db";

import { MeetingFormSchema, State, parseRawMeetingFormData } from "@/lib/schemas/meetings";

export async function createMeeting(
  prevState: State,
  formData: FormData
): Promise<State> {

  const session = await auth();
   
  if(!session?.user?.id || session.user.role !== "bishopric"){
    return{
      message: "Unauthorized: You must be a bishopric member to create a meeting",
    }
  }

  const rawData = parseRawMeetingFormData(formData);
  const validatedFields = MeetingFormSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing or invalid fields. Failed to create meeting.",
    };
  }

  const d = validatedFields.data;

  try {
    await createMeetingInDb({
      user_id: session.user.id,
      date: d.date,
      meeting_type: d.meetingType,
      presiding: d.presiding,
      conducting: d.conducting,
      opening_prayer: d.openingPrayer,
      closing_prayer: d.closingPrayer,
      stake_business: d.stakeBusiness,
      opening_hymn: { number: d.openingHymnNumber, title: d.openingHymnTitle },
      sacrament_hymn: {
        number: d.sacramentHymnNumber,
        title: d.sacramentHymnTitle,
      },
      closing_hymn: { number: d.closingHymnNumber, title: d.closingHymnTitle },
      announcements: d.announcements,
      speakers: d.speakers,
      ward_business: d.wardBusiness,
    });
  } catch (error) {
    console.error("Failed to create meeting:", error);
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "23505"
    ) {
      return {
        errors: {
          date: [`A sacrament meeting for ${d.date} already exists.`],
        },
        message: "Duplicate meeting date. Please select a different date.",
      };
    }
    return {
      message: "Database Error: Failed to create meeting.",
    };
  }

  revalidatePath("/meetings");
  redirect("/meetings");
}

export async function updateMeeting(
  id: number,
  prevState: State,
  formData: FormData
): Promise<State> {

  const session = await auth();

  if(!session?.user?.id || session.user.role !== "bishopric"){
    return{
      message: "Unauthorized: You must be a bishopric member to update a meeting",
    }
  }

  const rawData = parseRawMeetingFormData(formData);
  const validatedFields = MeetingFormSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing or invalid fields. Failed to update meeting.",
    };
  }

  const d = validatedFields.data;

  try {
    await updateMeetingInDb(id, {
      user_id: session.user.id,
      date: d.date,
      meeting_type: d.meetingType,
      presiding: d.presiding,
      conducting: d.conducting,
      opening_prayer: d.openingPrayer,
      closing_prayer: d.closingPrayer,
      stake_business: d.stakeBusiness,
      opening_hymn: { number: d.openingHymnNumber, title: d.openingHymnTitle },
      sacrament_hymn: {
        number: d.sacramentHymnNumber,
        title: d.sacramentHymnTitle,
      },
      closing_hymn: { number: d.closingHymnNumber, title: d.closingHymnTitle },
      announcements: d.announcements,
      speakers: d.speakers,
      ward_business: d.wardBusiness,
    });
  } catch (error) {
    console.error(`Failed to update meeting ${id}:`, error);
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "23505"
    ) {
      return {
        errors: {
          date: [`Another sacrament meeting already exists on ${d.date}.`],
        },
        message: "Duplicate meeting date. Please select a different date.",
      };
    }
    return {
      message: "Database Error: Failed to update meeting.",
    };
  }

  revalidatePath("/meetings");
  revalidatePath(`/meetings/${id}`);
  redirect("/meetings");
}

export async function deleteMeeting(id: number) {
  const session = await auth();
  if (!session?.user || session.user.role !== "bishopric") {
    throw new Error("Unauthorized: You must be a bishopric member to delete a meeting.");
  }
  try {
    await deleteMeetingFromDb(id);
  } catch (error) {
    console.error(`Failed to delete meeting ${id}:`, error);
    throw new Error("Database Error: Failed to delete meeting.");
  }

  revalidatePath("/meetings");
  redirect("/meetings");
}
