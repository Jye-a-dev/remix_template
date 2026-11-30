export type ExampleStatus = "ready" | "active";

export interface ExampleItem {
  id: string;
  title: string;
  description: string;
  status: ExampleStatus;
}

export interface ExampleOverview {
  appUrl: string;
  apiBaseUrl: string;
  items: ExampleItem[];
}
