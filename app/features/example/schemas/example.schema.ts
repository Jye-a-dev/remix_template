import { z } from "zod";

export const exampleItemSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(1),
  status: z.enum(["ready", "active"]),
});

export const createExampleInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Tiêu đề phải có ít nhất 2 ký tự")
    .max(80, "Tiêu đề tối đa 80 ký tự"),
  description: z
    .string()
    .trim()
    .min(4, "Mô tả phải có ít nhất 4 ký tự")
    .max(200, "Mô tả tối đa 200 ký tự"),
});

export type CreateExampleInput = z.infer<typeof createExampleInputSchema>;
