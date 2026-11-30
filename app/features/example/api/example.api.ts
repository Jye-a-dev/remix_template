import { z } from "zod";
import { fetchWithSchema } from "@/lib/http";
import { exampleItemSchema } from "@/features/example/schemas/example.schema";
import type { ExampleItem } from "@/features/example/types";

const DEFAULT_ITEMS: ExampleItem[] = [
  {
    id: "rr-framework",
    title: "React Router Framework Mode",
    description:
      "SSR mặc định qua react-router.config.ts, định tuyến chuẩn app/routes.ts và +types/*.",
    status: "active",
  },
  {
    id: "thin-routes",
    title: "Thin Routes + Feature-Based Hybrid",
    description:
      "app/routes/ chỉ điều phối loader/action; business logic nằm gọn trong app/features/.",
    status: "ready",
  },
  {
    id: "zod-env",
    title: "Zod v4 Validation & Fail-Fast Env",
    description:
      "Kiểm tra biến môi trường và payload form/API chặt chẽ ngay từ lúc khởi chạy.",
    status: "ready",
  },
];

export async function fetchExampleItems(): Promise<ExampleItem[]> {
  // Template mặc định trả dữ liệu cục bộ để chạy ngay không cần backend ngoài.
  // Khi tích hợp API thật, bỏ comment dòng dưới:
  // return fetchWithSchema("/examples", z.array(exampleItemSchema));
  void fetchWithSchema;
  return z.array(exampleItemSchema).parse(DEFAULT_ITEMS);
}
