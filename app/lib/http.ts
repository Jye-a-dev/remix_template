import { z } from "zod";
import { env } from "@/config/env";

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

export async function fetchWithSchema<TSchema extends z.ZodType>(
  path: string,
  schema: TSchema,
  init?: RequestInit,
): Promise<z.infer<TSchema>> {
  const url = path.startsWith("http")
    ? path
    : `${env.VITE_API_BASE_URL}${path}`;

  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new HttpError(
      response.status,
      `Request failed (${response.status}): ${response.statusText}`,
    );
  }

  const json: unknown = await response.json();
  return schema.parse(json);
}
