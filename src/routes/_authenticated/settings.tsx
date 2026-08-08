import { createFileRoute } from "@tanstack/react-router";
import SettingsPage from "@/pages/SettingsPage";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "Settings — NimaStruct" },
      {
        name: "description",
        content: "Manage your NimaStruct profile, roles and inspection preferences.",
      },
      { property: "og:title", content: "Settings — NimaStruct" },
      {
        property: "og:description",
        content: "Profile, role-based permissions and inspection preferences.",
      },
    ],
  }),
  component: SettingsPage,
});
