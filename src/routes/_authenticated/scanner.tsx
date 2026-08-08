import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import ScannerPage from "@/pages/ScannerPage";

const scannerSearchSchema = z.object({
  inspectionId: z.string().optional(),
});

export const Route = createFileRoute("/_authenticated/scanner")({
  validateSearch: scannerSearchSchema,
  head: () => ({
    meta: [
      { title: "AI Scanner — NimaStruct Inspection Workspace" },
      {
        name: "description",
        content:
          "Upload structural images, review AI preliminary observations and record engineer-verified findings.",
      },
      { property: "og:title", content: "AI Scanner — NimaStruct Inspection Workspace" },
      {
        property: "og:description",
        content: "AI-assisted preliminary observations with mandatory engineer verification.",
      },
    ],
  }),
  component: ScannerRoute,
});

function ScannerRoute() {
  const { inspectionId } = Route.useSearch();
  return <ScannerPage urlInspectionId={inspectionId} />;
}
