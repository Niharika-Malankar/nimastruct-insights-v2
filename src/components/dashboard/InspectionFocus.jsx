import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import SectionCard from "@/components/SectionCard";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { inspectionFocus } from "@/data/sampleData";

export default function InspectionFocus() {
  return (
    <SectionCard
      title="Inspection Focus"
      description="Records that need your attention today."
      action={
        <Button asChild variant="ghost" size="sm" className="rounded-xl text-brand hover:text-brand-hover">
          <Link to="/inspections">
            All inspections <ArrowRight className="ml-1 h-3.5 w-3.5" />
          </Link>
        </Button>
      }
      bodyClassName="flex flex-col gap-3"
    >
      {inspectionFocus.map((item) => (
        <div
          key={item.building}
          className="grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-sm font-semibold">{item.building}</h3>
              <span className="text-xs text-muted-foreground">{item.type}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <StatusBadge status={item.status} />
              <StatusBadge status={item.priority} />
            </div>
          </div>
          <Button asChild size="sm" variant="secondary" className="w-full rounded-xl sm:w-auto">
            <Link to="/scanner">{item.action}</Link>
          </Button>
        </div>
      ))}
    </SectionCard>
  );
}
