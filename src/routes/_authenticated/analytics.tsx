import { createFileRoute } from "@tanstack/react-router";
import AnalyticsPage from "@/pages/AnalyticsPage";

export const Route = createFileRoute("/_authenticated/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — NimaStruct Inspection Insights" },
      {
        name: "description",
        content:
          "Inspection volume, defect categories, severity mix and report generation statistics.",
      },
      { property: "og:title", content: "Analytics — NimaStruct Inspection Insights" },
      {
        property: "og:description",
        content: "Visualise structural inspection performance and findings across your portfolio.",
      },
    ],
  }),
  component: AnalyticsPage,
});
