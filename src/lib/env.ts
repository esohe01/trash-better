import "server-only";
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z
    .url()
    .refine((value) => {
      const protocol = new URL(value).protocol;
      return protocol === "postgres:" || protocol === "postgresql:";
    }, "Expected a PostgreSQL connection URL"),
});

const parsed = envSchema.safeParse({ DATABASE_URL: process.env.DATABASE_URL });

if (!parsed.success) {
  throw new Error("Invalid server environment: DATABASE_URL must be a PostgreSQL connection URL.");
}

export const env = parsed.data;
