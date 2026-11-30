import { z } from "zod";

const clientEnvSchema = z.object({
  VITE_APP_URL: z.url().default("http://localhost:5000"),
  VITE_API_BASE_URL: z.url().default("http://localhost:8000/api"),
});

const serverEnvSchema = clientEnvSchema.extend({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
});

function parseEnv() {
  const isServer = typeof window === "undefined";
  const rawEnv = isServer
    ? {
        ...process.env,
        VITE_APP_URL: process.env.VITE_APP_URL ?? import.meta.env.VITE_APP_URL,
        VITE_API_BASE_URL:
          process.env.VITE_API_BASE_URL ?? import.meta.env.VITE_API_BASE_URL,
      }
    : {
        VITE_APP_URL: import.meta.env.VITE_APP_URL,
        VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
      };

  const schema = isServer ? serverEnvSchema : clientEnvSchema;
  const parsed = schema.safeParse(rawEnv);

  if (!parsed.success) {
    console.error(
      "Invalid environment variables:",
      z.flattenError(parsed.error).fieldErrors,
    );
    throw new Error("Invalid environment configuration.");
  }

  return parsed.data;
}

export const env = parseEnv();
