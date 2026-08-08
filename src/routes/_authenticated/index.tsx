import { createFileRoute } from "@tanstack/react-router";
import DashboardPage from "@/pages/DashboardPage";

export const Route = createFileRoute("/_authenticated/")({
  head: () => ({
    meta: [
      { title: "NimaStruct Dashboard — Structural Inspection Overview" },
      {
        name: "description",
        content:
          "Track structural inspections, AI preliminary observations, findings and reports from one engineering dashboard.",
      },
      { property: "og:title", content: "NimaStruct Dashboard — Structural Inspection Overview" },
      {
        property: "og:description",
        content:
          "AI-assisted structural inspection and audit reporting for engineers and inspectors.",
      },
    ],
  }),
  component: DashboardPage,
});
