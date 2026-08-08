import { createFileRoute } from "@tanstack/react-router";
import AuthPage from "@/pages/AuthPage";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — NimaStruct" },
      {
        name: "description",
        content: "Log in or create a NimaStruct account to manage structural inspections.",
      },
      { property: "og:title", content: "Sign in — NimaStruct" },
      {
        property: "og:description",
        content: "Access AI-assisted structural inspection and audit reporting.",
      },
    ],
  }),
  component: AuthPage,
});
