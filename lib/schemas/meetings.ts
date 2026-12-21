/**
 * Validation schemas, form state types, and raw FormData parsing helpers
 * for Sacrament Meeting creation and update forms.
 *
 * NOTE: Keep this module free of `"use server"` so synchronous helpers
 * and Zod schema objects can be safely imported by Server Actions and forms.
 */

import { z } from "zod";
import type { Speaker, BusinessItem } from "@/types/meetings";

export type State = {
  errors?: {
    date?: string[];
    meetingType?: string[];
    presiding?: string[];
    conducting?: string[];
    openingPrayer?: string[];
    closingPrayer?: string[];
    openingHymnNumber?: string[];
    openingHymnTitle?: string[];
    sacramentHymnNumber?: string[];
    sacramentHymnTitle?: string[];
    closingHymnNumber?: string[];
    closingHymnTitle?: string[];
    announcements?: string[];
    speakers?: string[];
    wardBusiness?: string[];
  };
  message?: string | null;
};

const SpeakerSchema = z.object({
  name: z.string().trim().min(1),
  topic: z.string().trim(),
  type: z.enum(["speaker", "musical-number"]),
});

const BusinessItemSchema = z.object({
  description: z.string().trim(),
  name: z.string().trim(),
  calling: z.string().trim().optional(),
  officiator: z.string().trim().optional(),
});

// Flat field keys match form inputs so fieldErrors maps 1-to-1 with UI fields
export const MeetingFormSchema = z.object({
  date: z.string().min(1, "Please select a meeting date."),
  meetingType: z.enum(["regular", "testimony", "stake", "general", "special"]),
  presiding: z.string().trim().min(1, "Presiding officer is required."),
  conducting: z.string().trim().min(1, "Conducting officer is required."),
  openingPrayer: z.string().trim().min(1, "Opening prayer is required."),
  closingPrayer: z.string().trim().min(1, "Closing prayer is required."),
  stakeBusiness: z.boolean(),
   openingHymnNumber: z.coerce
    .number({ error: "Opening hymn must be a number." })
    .int("Opening hymn must be a whole number.")
    .positive("Opening hymn must be greater than 0."),
  openingHymnTitle: z.string().trim().min(1, "Opening hymn title is required."),
  sacramentHymnNumber: z.coerce
    .number({ error: "Sacrament hymn must be a number." })
    .int("Sacrament hymn must be a whole number.")
    .positive("Sacrament hymn must be greater than 0."),
  sacramentHymnTitle: z
    .string()
    .trim()
    .min(1, "Sacrament hymn title is required."),
  closingHymnNumber: z.coerce
    .number({ error: "Closing hymn must be a number." })
    .int("Closing hymn must be a whole number.")
    .positive("Closing hymn must be greater than 0."),
  closingHymnTitle: z.string().trim().min(1, "Closing hymn title is required."),
  announcements: z.array(z.string()),
  speakers: z.array(SpeakerSchema),
  wardBusiness: z.array(BusinessItemSchema),
});

export function parseRawMeetingFormData(formData: FormData) {
  const announcements = (formData.getAll("announcements") as string[])
    .map((item) => item.trim())
    .filter((item) => item !== "");

  const speakerNames = formData.getAll("speakerName") as string[];
  const speakerTopics = formData.getAll("speakerTopic") as string[];
  const speakerTypes = formData.getAll("speakerType") as (
    | "speaker"
    | "musical-number"
  )[];

  const speakers: Speaker[] = speakerNames
    .map((name, index) => ({
      name: name.trim(),
      topic: (speakerTopics[index] || "").trim(),
      type: speakerTypes[index] || "speaker",
    }))
    .filter((speaker) => speaker.name !== "");

  const businessDescriptions = formData.getAll("businessDescription") as string[];
  const businessNames = formData.getAll("businessName") as string[];
  const businessCallings = formData.getAll("businessCalling") as string[];
  const businessOfficiators = formData.getAll("businessOfficiator") as string[];

  const wardBusiness: BusinessItem[] = businessNames
    .map((name, index) => ({
      description: (businessDescriptions[index] || "").trim(),
      name: name.trim(),
      calling: businessCallings[index]?.trim() || undefined,
      officiator: businessOfficiators[index]?.trim() || undefined,
    }))
    .filter((item) => item.name !== "" || item.description !== "");

  return {
    date: formData.get("date"),
    meetingType: formData.get("meetingType"),
    presiding: formData.get("presiding"),
    conducting: formData.get("conducting"),
    openingPrayer: formData.get("openingPrayer"),
    closingPrayer: formData.get("closingPrayer"),
    stakeBusiness: formData.get("stakeBusiness") === "on",
    openingHymnNumber: formData.get("openingHymnNumber"),
    openingHymnTitle: formData.get("openingHymnTitle"),
    sacramentHymnNumber: formData.get("sacramentHymnNumber"),
    sacramentHymnTitle: formData.get("sacramentHymnTitle"),
    closingHymnNumber: formData.get("closingHymnNumber"),
    closingHymnTitle: formData.get("closingHymnTitle"),
    announcements,
    speakers,
    wardBusiness,
  };
}


