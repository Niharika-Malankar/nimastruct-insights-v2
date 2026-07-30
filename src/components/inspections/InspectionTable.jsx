import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, FileDown, ListFilter, Pencil, Search } from "lucide-react";
import { toast } from "sonner";
import SectionCard from "@/components/SectionCard";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { inspections } from "@/data/sampleData";

const statuses = ["All Statuses", "Completed", "In Progress", "Draft", "Needs Review"];

export default function InspectionTable({ title = "Recent Inspections", description }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All Statuses");

  const rows = useMemo(
    () =>
      inspections.filter((item) => {
        const matchesQuery = `${item.id} ${item.building} ${item.type}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesStatus = status === "All Statuses" || item.status === status;
        return matchesQuery && matchesStatus;
      }),
    [query, status],
  );

  return (
    <SectionCard title={title} description={description}>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ID, building or inspection type"
            aria-label="Search inspections"
            className="h-10 rounded-xl pl-9"
          />
        </div>
        <Button
          variant="outline"
          className="h-10 rounded-xl"
          onClick={() => toast.success("Filters applied.")}
        >
          <ListFilter className="mr-1.5 h-4 w-4" /> Filter
        </Button>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="h-10 w-full rounded-xl sm:w-[170px]" aria-label="Filter by status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {rows.map((row) => (
          <div key={row.id} className="rounded-2xl border border-border p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{row.building}</p>
                <p className="text-xs text-muted-foreground">
                  {row.id} · {row.type}
                </p>
              </div>
              <StatusBadge status={row.status} />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {row.date} · {row.findings} findings
            </p>
            <div className="mt-3 flex gap-2">
              <Button asChild size="sm" variant="outline" className="flex-1 rounded-xl">
                <Link to="/scanner">View</Link>
              </Button>
              <Button asChild size="sm" className="flex-1 rounded-xl">
                <Link to="/reports/$reportId" params={{ reportId: "RPT-2041" }}>Report</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="px-3 py-3 font-medium">ID</th>
              <th scope="col" className="px-3 py-3 font-medium">Building Name</th>
              <th scope="col" className="px-3 py-3 font-medium">Inspection Type</th>
              <th scope="col" className="px-3 py-3 font-medium">Inspection Date</th>
              <th scope="col" className="px-3 py-3 font-medium">Findings</th>
              <th scope="col" className="px-3 py-3 font-medium">Status</th>
              <th scope="col" className="px-3 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-border last:border-0 hover:bg-muted/60">
                <td className="px-3 py-3 font-medium">{row.id}</td>
                <td className="px-3 py-3">{row.building}</td>
                <td className="px-3 py-3 text-muted-foreground">{row.type}</td>
                <td className="px-3 py-3 text-muted-foreground">{row.date}</td>
                <td className="px-3 py-3">{row.findings}</td>
                <td className="px-3 py-3"><StatusBadge status={row.status} /></td>
                <td className="px-3 py-3">
                  <div className="flex justify-end gap-1">
                    <Button asChild variant="ghost" size="icon" className="h-8 w-8 rounded-lg" aria-label={`View ${row.id}`}>
                      <Link to="/scanner"><Eye className="h-4 w-4" /></Link>
                    </Button>
                    <Button asChild variant="ghost" size="icon" className="h-8 w-8 rounded-lg" aria-label={`Edit ${row.id}`}>
                      <Link to="/scanner"><Pencil className="h-4 w-4" /></Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-lg text-brand hover:text-brand-hover"
                      aria-label={`Generate report for ${row.id}`}
                      onClick={() => toast.success("Report generated successfully.")}
                    >
                      <FileDown className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">No inspections match your filters.</p>
        )}
      </div>
    </SectionCard>
  );
}
