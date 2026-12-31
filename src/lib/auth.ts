import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { nextCookies } from "better-auth/next-js";
import { Resend } from "resend";
import { db } from "@/db/client";
import { authAccounts, authSessions, authVerifications, users } from "@/db/schema";
import { env } from "@/lib/env";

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
      user: users,
      session: authSessions,
      account: authAccounts,
      verification: authVerifications,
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
  plugins: [nextCookies()],
});
