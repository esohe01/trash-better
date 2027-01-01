import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120, "Use 120 characters or fewer."),
  phone: z.string().trim().regex(/^\+[1-9]\d{7,14}$/, "Use E.164 format, for example +2348012345678."),
  state: z.string().trim().max(80, "Use 80 characters or fewer."),
  city: z.string().trim().max(100, "Use 100 characters or fewer."),
  avatarUrl: z.union([z.literal(""), z.url("Enter a valid image URL.")]),
  isBusiness: z.boolean().default(false),
  businessName: z.string().trim().max(160, "Use 160 characters or fewer.").default(""),
  businessType: z.enum(["aggregator", "recycler", "other"]).default("other"),
  businessDescription: z.string().trim().max(1000, "Use 1,000 characters or fewer.").default(""),
  businessState: z.string().trim().max(80, "Use 80 characters or fewer.").default(""),
  businessCity: z.string().trim().max(100, "Use 100 characters or fewer.").default(""),
}).superRefine((value, context) => {
  if (!value.isBusiness) return;
  for (const field of ["businessName", "businessState", "businessCity"] as const) {
    if (!value[field]) context.addIssue({ code: "custom", path: [field], message: "This field is required for a business profile." });
  }
});

export type ProfileValues = z.infer<typeof profileSchema>;
