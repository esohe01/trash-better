import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120, "Use 120 characters or fewer."),
  phone: z.string().trim().regex(/^\+[1-9]\d{7,14}$/, "Use E.164 format, for example +2348012345678."),
  state: z.string().trim().max(80, "Use 80 characters or fewer."),
  city: z.string().trim().max(100, "Use 100 characters or fewer."),
  avatarUrl: z.union([z.literal(""), z.url("Enter a valid image URL.")]),
});

export type ProfileValues = z.infer<typeof profileSchema>;
