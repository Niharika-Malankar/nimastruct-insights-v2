import { createFileRoute } from "@tanstack/react-router";
import InspectionsPage from "@/pages/InspectionsPage";

export const Route = createFileRoute("/_authenticated/inspections")({
  head: () => ({
    meta: [
      { title: "Inspections — NimaStruct" },
      {
        name: "description",
        content: "Search, filter and manage every structural inspection record and its findings.",
      },
      { property: "og:title", content: "Inspections — NimaStruct" },
      {
        property: "og:description",
        content: "Manage structural inspection records, statuses and findings in NimaStruct.",
      },
    ],
  }),
  component: InspectionsPage,
});
