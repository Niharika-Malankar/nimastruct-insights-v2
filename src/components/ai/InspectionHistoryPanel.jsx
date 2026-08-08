import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StatusBadge from "@/components/StatusBadge";
import { listInspections } from "@/services/inspectionService";
import { cn } from "@/lib/utils";

export default function InspectionHistoryPanel({ selectedId, onSelect, onNew }) {
  const [query, setQuery] = useState("");
  const { data: inspections = [], isLoading } = useQuery({
    queryKey: ["inspections"],
    queryFn: listInspections,
  });
  const rows = inspections.filter((i) =>
    `${i.building} ${i.type}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <aside className="card-surface flex flex-col gap-3 p-4">
      <Button className="w-full rounded-xl" onClick={onNew}>
        <Plus className="mr-1.5 h-4 w-4" /> New Inspection
      </Button>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search inspection history"
          aria-label="Search inspection history"
          className="h-10 rounded-xl pl-9"
        />
      </div>
      <h2 className="pt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Recent Inspections
      </h2>
      <ul className="space-y-2">
        {rows.length === 0 && (
          <li className="rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground">
            {isLoading ? "Loading…" : "No saved inspections yet."}
          </li>
        )}
        {rows.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onSelect(item)}
              className={cn(
                "w-full rounded-xl border border-border p-3 text-left transition-colors hover:bg-muted",
                selectedId === item.id && "border-brand/30 bg-brand-soft",
              )}
            >
              <p className="truncate text-sm font-medium">{item.building}</p>
              <p className="text-xs text-muted-foreground">
                {item.type} · {item.date}
              </p>
              <StatusBadge status={item.status} className="mt-2" />
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
