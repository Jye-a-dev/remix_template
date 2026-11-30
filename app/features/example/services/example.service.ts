import { z } from "zod";
import { env } from "@/config/env";
import { fetchExampleItems } from "@/features/example/api/example.api";
import { createExampleInputSchema } from "@/features/example/schemas/example.schema";
import type { ExampleItem, ExampleOverview } from "@/features/example/types";

export async function getExampleOverview(): Promise<ExampleOverview> {
  const items = await fetchExampleItems();
  return {
    appUrl: env.VITE_APP_URL,
    apiBaseUrl: env.VITE_API_BASE_URL,
    items,
  };
}

export interface CreateExampleResult {
  ok: boolean;
  item?: ExampleItem;
  errors?: Record<string, string[]>;
}

export async function createExampleItem(
  formData: FormData,
): Promise<CreateExampleResult> {
  const raw = {
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
  };

  const parsed = createExampleInputSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      errors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  return {
    ok: true,
    item: {
      id: crypto.randomUUID(),
      title: parsed.data.title,
      description: parsed.data.description,
      status: "active",
    },
  };
}
