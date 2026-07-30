import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import SectionCard from "@/components/SectionCard";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { upcomingInspections } from "@/data/sampleData";
import { cn } from "@/lib/utils";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const weekdays = ["S", "M", "T", "W", "T", "F", "S"];
const highlighted = [30, 2, 5];

export default function InspectionSchedule() {
  const [monthIndex, setMonthIndex] = useState(6);
  const year = 2026;
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  return (
    <SectionCard
      title="Inspection Schedule"
      action={
        <Button asChild size="sm" className="rounded-xl">
          <Link to="/scanner">
            <Plus className="mr-1 h-3.5 w-3.5" /> Add Inspection
          </Link>
        </Button>
      }
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          {months[monthIndex]} {year}
        </span>
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous month"
            className="h-8 w-8 rounded-lg"
            onClick={() => setMonthIndex((m) => (m + 11) % 12)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next month"
            className="h-8 w-8 rounded-lg"
            onClick={() => setMonthIndex((m) => (m + 1) % 12)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] text-muted-foreground">
        {weekdays.map((d, i) => (
          <span key={`${d}-${i}`} className="py-1">{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {cells.map((day, i) => (
          <span
            key={i}
            className={cn(
              "flex h-8 items-center justify-center rounded-lg",
              day && "hover:bg-muted",
              day && monthIndex === 6 && highlighted.includes(day) && day > 20
                ? "bg-brand font-semibold text-primary-foreground hover:bg-brand"
                : "",
            )}
          >
            {day ?? ""}
          </span>
        ))}
      </div>

      <div className="mt-5 space-y-3 border-t border-border pt-4">
        <h3 className="text-sm font-semibold">Upcoming Inspections</h3>
        {upcomingInspections.map((item) => (
          <div
            key={item.building}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl border border-border p-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{item.building}</p>
              <p className="text-xs text-muted-foreground">
                {item.type} · {item.date} · {item.time}
              </p>
              <StatusBadge status={item.status} className="mt-1.5" />
            </div>
            <Button asChild variant="ghost" size="sm" className="rounded-lg text-brand hover:text-brand-hover">
              <Link to="/inspections">View</Link>
            </Button>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
