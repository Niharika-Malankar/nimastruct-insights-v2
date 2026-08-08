import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import SectionCard from "@/components/SectionCard";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { listInspections } from "@/services/inspectionService";
import { upcomingInspections as fallbackUpcoming } from "@/data/sampleData";
import { cn } from "@/lib/utils";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function InspectionSchedule() {
  const now = new Date();
  const [monthIndex, setMonthIndex] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());

  const { data: inspections = [] } = useQuery({
    queryKey: ["inspections"],
    queryFn: listInspections,
  });

  // Upcoming: non-completed inspections, most recent first (already sorted desc by date)
  const liveUpcoming = inspections
    .filter((i) => i.status !== "Completed")
    .slice(0, 3)
    .map((i) => ({
      id: i.id,
      building: i.building,
      type: i.type,
      date: i.date,
      time: "—",
      status: i.status,
    }));

  const upcoming = liveUpcoming.length > 0 ? liveUpcoming : fallbackUpcoming;

  // Highlight days that have inspections in the current month/year
  const highlightedDays = new Set(
    inspections
      .filter((i) => {
        if (!i.date) return false;
        const d = new Date(i.date);
        return d.getFullYear() === year && d.getMonth() === monthIndex;
      })
      .map((i) => new Date(i.date).getDate()),
  );

  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const prevMonth = () => {
    if (monthIndex === 0) {
      setMonthIndex(11);
      setYear((y) => y - 1);
    } else setMonthIndex((m) => m - 1);
  };
  const nextMonth = () => {
    if (monthIndex === 11) {
      setMonthIndex(0);
      setYear((y) => y + 1);
    } else setMonthIndex((m) => m + 1);
  };

  const today = now.getDate();
  const isCurrentMonth = monthIndex === now.getMonth() && year === now.getFullYear();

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
          {MONTHS[monthIndex]} {year}
        </span>
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous month"
            className="h-8 w-8 rounded-lg"
            onClick={prevMonth}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next month"
            className="h-8 w-8 rounded-lg"
            onClick={nextMonth}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] text-muted-foreground">
        {WEEKDAYS.map((d, i) => (
          <span key={`${d}-${i}`} className="py-1">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {cells.map((day, i) => (
          <span
            key={i}
            className={cn(
              "flex h-8 items-center justify-center rounded-lg",
              day && "hover:bg-muted",
              day && isCurrentMonth && day === today && "ring-1 ring-brand",
              day &&
                highlightedDays.has(day) &&
                "bg-brand font-semibold text-primary-foreground hover:bg-brand",
            )}
          >
            {day ?? ""}
          </span>
        ))}
      </div>

      <div className="mt-5 space-y-3 border-t border-border pt-4">
        <h3 className="text-sm font-semibold">Upcoming Inspections</h3>
        {upcoming.length === 0 ? (
          <p className="text-xs text-muted-foreground">No upcoming inspections.</p>
        ) : (
          upcoming.map((item) => (
            <div
              key={item.id ?? item.building}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl border border-border p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{item.building}</p>
                <p className="text-xs text-muted-foreground">
                  {item.type} · {item.date} · {item.time}
                </p>
                <StatusBadge status={item.status} className="mt-1.5" />
              </div>
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="rounded-lg text-brand hover:text-brand-hover"
              >
                {item.id ? (
                  <Link to="/scanner" search={{ inspectionId: item.id }}>
                    View
                  </Link>
                ) : (
                  <Link to="/inspections">View</Link>
                )}
              </Button>
            </div>
          ))
        )}
      </div>
    </SectionCard>
  );
}
