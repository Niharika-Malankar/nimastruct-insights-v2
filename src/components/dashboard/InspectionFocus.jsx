import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import SectionCard from "@/components/SectionCard";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { listInspections } from "@/services/inspectionService";
import { inspectionFocus as fallbackFocus } from "@/data/sampleData";

export default function InspectionFocus() {
  const { data: inspections = [], isLoading } = useQuery({
    queryKey: ["inspections"],
    queryFn: listInspections,
  });

  // Derive focus items: most recent inspections that need attention
  const liveItems = inspections
    .filter((i) => ["In Progress", "Needs Review", "Critical", "High Priority"].includes(i.status))
    .slice(0, 3)
    .map((i) => ({
      id: i.id,
      building: i.building,
      type: i.type,
      description: `${i.findings} finding${i.findings !== 1 ? "s" : ""} recorded · ${i.location}`,
      status: i.status,
      priority:
        i.status === "Critical"
          ? "Critical"
          : i.status === "Needs Review"
            ? "Critical"
            : "High Priority",
      action:
        i.status === "Needs Review" ? "Review" : i.status === "In Progress" ? "View" : "Continue",
    }));

  const items = liveItems.length > 0 ? liveItems : fallbackFocus;

  return (
    <SectionCard
      title="Inspection Focus"
      description="Records that need your attention today."
      action={
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="rounded-xl text-brand hover:text-brand-hover"
        >
          <Link to="/inspections">
            All inspections <ArrowRight className="ml-1 h-3.5 w-3.5" />
          </Link>
        </Button>
      }
      bodyClassName="flex flex-col gap-3"
    >
      {isLoading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-[100px] rounded-2xl" />
          ))}
        </div>
      ) : (
        items.map((item) => (
          <div
            key={item.id ?? item.building}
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
              {item.id ? (
                <Link to="/scanner" search={{ inspectionId: item.id }}>
                  {item.action}
                </Link>
              ) : (
                <Link to="/scanner">{item.action}</Link>
              )}
            </Button>
          </div>
        ))
      )}
      {!isLoading && items.length === 0 && (
        <p className="py-6 text-center text-sm text-muted-foreground">
          No inspections need attention right now.
        </p>
      )}
    </SectionCard>
  );
}
