import { Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import AiDisclaimer from "@/components/AiDisclaimer";
import { listInspections } from "@/services/inspectionService";

export default function AiInsights() {
  const { data: inspections = [] } = useQuery({
    queryKey: ["inspections"],
    queryFn: listInspections,
  });

  const needsReview = inspections.filter(
    (i) => i.status === "Needs Review" || i.status === "Critical",
  ).length;

  const recentHighSeverity = inspections.find(
    (i) => i.status === "Needs Review" || i.status === "Critical",
  );

  const insights =
    needsReview > 0
      ? [
          `${needsReview} inspection${needsReview !== 1 ? "s" : ""} require engineer verification.`,
          recentHighSeverity
            ? `Possible defects flagged in ${recentHighSeverity.building} — review recommended.`
            : "Review all flagged inspections to clear the queue.",
        ]
      : [
          "All inspections are up to date.",
          "Start a new inspection to capture structural observations.",
        ];

  return (
    <section className="card-surface border-brand/20 bg-brand-soft p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </span>
        <h2 className="text-base font-semibold tracking-tight">
          AI Insights &amp; Priority Actions
        </h2>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-foreground">
        {insights.map((insight) => (
          <li key={insight} className="rounded-xl bg-card px-3 py-2 shadow-soft">
            {insight}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button asChild size="sm" className="rounded-xl">
          <Link to="/scanner">View Details</Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="rounded-xl bg-card">
          <Link to="/inspections">Review All</Link>
        </Button>
      </div>
      <AiDisclaimer className="mt-4 border-brand/25 bg-card" compact />
    </section>
  );
}
