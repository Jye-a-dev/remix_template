import { CheckCircle2, PlusCircle, Server } from "lucide-react";
import { Form, useNavigation } from "react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { CreateExampleResult } from "@/features/example/services/example.service";
import type { ExampleOverview } from "@/features/example/types";

interface ExampleDashboardProps {
  overview: ExampleOverview;
  actionResult?: CreateExampleResult;
}

export function ExampleDashboard({
  overview,
  actionResult,
}: ExampleDashboardProps) {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  const items = actionResult?.item
    ? [actionResult.item, ...overview.items]
    : overview.items;

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <Server className="h-3.5 w-3.5" />
          <span>App URL: {overview.appUrl}</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Production-Ready React Router Template
        </h1>
        <p className="max-w-2xl text-base text-slate-600 dark:text-slate-400">
          Kiến trúc Thin Routes + Feature-Based Hybrid với TypeScript strict,
          Tailwind CSS v4 và Zod v4 validation.
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {items.map((item) => (
          <Card key={item.id} className="flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold tracking-tight">{item.title}</h2>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>
            <span className="inline-flex w-fit rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {item.status}
            </span>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="mb-4 text-lg font-semibold">
          Kiểm thử Route Action + Zod Validation
        </h2>
        <Form method="post" className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="title" className="block text-sm font-medium">
              Tiêu đề module
            </label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Ví dụ: Auth Feature"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950"
            />
            {actionResult?.errors?.title?.[0] && (
              <p className="text-xs text-red-600 dark:text-red-400">
                {actionResult.errors.title[0]}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="description" className="block text-sm font-medium">
              Mô tả ngắn
            </label>
            <input
              id="description"
              name="description"
              type="text"
              placeholder="Ví dụ: Xử lý đăng nhập & session"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950"
            />
            {actionResult?.errors?.description?.[0] && (
              <p className="text-xs text-red-600 dark:text-red-400">
                {actionResult.errors.description[0]}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" disabled={isSubmitting}>
              <PlusCircle className="h-4 w-4" />
              {isSubmitting ? "Đang xử lý..." : "Thêm mục kiểm thử"}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
