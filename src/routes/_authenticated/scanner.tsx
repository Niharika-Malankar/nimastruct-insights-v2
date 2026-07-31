import { createFileRoute } from "@tanstack/react-router";
import ScannerPage from "@/pages/ScannerPage";

export const Route = createFileRoute("/_authenticated/scanner")({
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
  component: ScannerPage,
});
