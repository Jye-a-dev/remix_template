import type { Route } from "./+types/home";
import { ExampleDashboard } from "@/features/example/components/example-dashboard";
import {
  createExampleItem,
  getExampleOverview,
} from "@/features/example/services/example.service";
import { MainLayout } from "@/layouts/main-layout";

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "Remix / React Router Template" },
    {
      name: "description",
      content: "Production-ready React Router Framework Mode template",
    },
  ];
}

export async function loader() {
  return {
    overview: await getExampleOverview(),
  };
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  return createExampleItem(formData);
}

export default function Home({ loaderData, actionData }: Route.ComponentProps) {
  return (
    <MainLayout>
      <ExampleDashboard
        overview={loaderData.overview}
        actionResult={actionData}
      />
    </MainLayout>
  );
}
