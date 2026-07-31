import { createFileRoute } from "@tanstack/react-router";
import ReportPreviewPage from "@/pages/ReportPreviewPage";

export const Route = createFileRoute("/_authenticated/reports/$reportId")({
  head: ({ params }) => ({
    meta: [
      { title: `Report ${params.reportId} — NimaStruct` },
      {
        name: "description",
        content:
          "Structural inspection report preview with building details, verified findings, severity and recommendations.",
      },
      { property: "og:title", content: `Report ${params.reportId} — NimaStruct` },
      {
        property: "og:description",
        content: "Engineer-verified structural inspection report with downloadable PDF.",
      },
    ],
  }),
  component: ReportRoute,
});

function ReportRoute() {
  const { reportId } = Route.useParams();
  return <ReportPreviewPage reportId={reportId} />;
}
