import { createFileRoute } from "@tanstack/react-router";
import ReportsPage from "@/pages/ReportsPage";

export const Route = createFileRoute("/_authenticated/reports/")({
  head: () => ({
    meta: [
      { title: "Reports — NimaStruct Structural Audit Reports" },
      {
        name: "description",
        content: "Browse, download and regenerate structural inspection and audit reports.",
      },
      { property: "og:title", content: "Reports — NimaStruct Structural Audit Reports" },
      {
        property: "og:description",
        content: "Structured structural inspection and audit reports, ready to download as PDF.",
      },
    ],
  }),
  component: ReportsPage,
});
