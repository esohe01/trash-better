import { z } from "zod";

export const signUpFormSchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters.").max(120, "Use 120 characters or fewer."),
  email: z.email("Enter a valid email address.").max(254, "Email address is too long."),
  phone: z.string().trim().regex(/^\+[1-9]\d{7,14}$/, "Use E.164 format, for example +2348000000000."),
  password: z.string().min(8, "Use at least 8 characters.").max(128, "Use 128 characters or fewer."),
});

export const signInFormSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password.").max(128, "Password is too long."),
});

export const forgotPasswordSchema = z.object({ email: z.email("Enter a valid email address.") });
export const resetPasswordSchema = z.object({
  token: z.string().min(1, "This reset link is missing or invalid."),
  newPassword: z.string().min(8, "Use at least 8 characters.").max(128, "Use 128 characters or fewer."),
});

export const betterAuthSignUpSchema = signUpFormSchema.pick({ name: true, email: true, password: true });
export const betterAuthSignInSchema = signInFormSchema;
