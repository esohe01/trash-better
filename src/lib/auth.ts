import "server-only";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { nextCookies } from "better-auth/next-js";
import { Resend } from "resend";
import { db } from "@/db/client";
import { authAccounts, authSessions, authVerifications, users } from "@/db/schema";
import { env } from "@/lib/env";
import { betterAuthSignInSchema, betterAuthSignUpSchema, forgotPasswordSchema, resetPasswordSchema } from "@/lib/auth-schemas";

const baseURL = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : env.BETTER_AUTH_URL;

const resend = new Resend(env.RESEND_API_KEY);

export const auth = betterAuth({
  appName: "Trash Better",
  baseURL,
  secret: env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      users,
      auth_sessions: authSessions,
      auth_accounts: authAccounts,
      auth_verifications: authVerifications,
    },
  }),
  user: {
    modelName: "users",
    fields: { name: "fullName", image: "avatarUrl", emailVerified: "emailVerified" },
    additionalFields: {
      phone: { type: "string", required: false, input: true },
      state: { type: "string", required: false, input: true },
      city: { type: "string", required: false, input: true },
    },
  },
  session: { modelName: "auth_sessions" },
  account: { modelName: "auth_accounts" },
  verification: { modelName: "auth_verifications" },
  advanced: { database: { generateId: "uuid" } },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    sendResetPassword: async ({ user, url }) => {
      const { error } = await resend.emails.send({
        from: env.EMAIL_FROM,
        to: user.email,
        subject: "Reset your Trash Better password",
        html: `<p>We received a request to reset the password for your Trash Better account.</p><p><a href="${url}">Choose a new password</a></p><p>If you did not request this, you can ignore this email.</p>`,
      });
      if (error) throw new Error("Password reset email could not be sent.");
    },
  },
  hooks: {
    before: createAuthMiddleware(async (context) => {
      if (context.path === "/sign-up/email") {
        const parsed = betterAuthSignUpSchema.safeParse(context.body);
        if (!parsed.success) throw new APIError("BAD_REQUEST", { message: "Check your name, email, and password." });
      }
      if (context.path === "/sign-in/email") {
        const parsed = betterAuthSignInSchema.safeParse(context.body);
        if (!parsed.success) throw new APIError("BAD_REQUEST", { message: "Enter a valid email and password." });
      }
      if (context.path === "/request-password-reset") {
        const parsed = forgotPasswordSchema.safeParse(context.body);
        if (!parsed.success) throw new APIError("BAD_REQUEST", { message: "Enter a valid email address." });
      }
      if (context.path === "/reset-password") {
        const parsed = resetPasswordSchema.safeParse(context.body);
        if (!parsed.success) throw new APIError("BAD_REQUEST", { message: "Check the reset token and new password." });
      }
    }),
  },
  plugins: [nextCookies()],
});
