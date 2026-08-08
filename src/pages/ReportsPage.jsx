import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Download, Eye, Search } from "lucide-react";
import { toast } from "sonner";
import AppShell from "@/components/layout/AppShell";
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
import { getReportDetail, listReports } from "@/services/inspectionService";
import { downloadReportPdf } from "@/services/reportService";

const RANGE_DAYS = {
  "Last 7 Days": 7,
  "Last 30 Days": 30,
  "Last 6 Months": 183,
  "Last 12 Months": 365,
};

function isWithinRange(dateStr, days) {
  if (!dateStr || dateStr === "—") return true;
  const reportDate = new Date(dateStr);
  if (isNaN(reportDate.getTime())) return true;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return reportDate >= cutoff;
}

export default function ReportsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All Statuses");
  const [range, setRange] = useState("Last 6 Months");
  const { data: reports = [], isLoading } = useQuery({
    queryKey: ["reports"],
    queryFn: listReports,
  });

  const rows = useMemo(
    () =>
      reports.filter(
        (r) =>
          `${r.shortId} ${r.building} ${r.engineer}`.toLowerCase().includes(query.toLowerCase()) &&
          (status === "All Statuses" || r.status === status) &&
          isWithinRange(r.generatedAt, RANGE_DAYS[range] ?? 183),
      ),
    [reports, query, status, range],
  );

  return (
    <AppShell title="Reports" subtitle="Generated structural inspection and audit reports">
      <SectionCard title="Report Library">
        <div className="mb-4 flex flex-col gap-2 lg:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reports"
              aria-label="Search reports"
              className="h-10 rounded-xl pl-9"
            />
          </div>
          <Select value={range} onValueChange={setRange}>
            <SelectTrigger className="h-10 w-full rounded-xl lg:w-44" aria-label="Date filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(RANGE_DAYS).map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger
              className="h-10 w-full rounded-xl lg:w-44"
              aria-label="Report status filter"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["All Statuses", "Approved", "Pending Approval", "Draft", "Rejected"].map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {rows.map((report) => (
            <article key={report.id} className="rounded-2xl border border-border p-4">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold">{report.building}</h3>
                  <p className="text-xs text-muted-foreground">{report.shortId}</p>
                </div>
                <StatusBadge status={report.status} />
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                <div>
                  <dt className="inline">Inspection date: </dt>
                  <dd className="inline text-foreground">{report.inspectionDate}</dd>
                </div>
                <div>
                  <dt className="inline">Generated: </dt>
                  <dd className="inline text-foreground">{report.generatedAt}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="inline">Engineer: </dt>
                  <dd className="inline text-foreground">{report.engineer}</dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild size="sm" className="rounded-xl">
                  <Link to="/reports/$reportId" params={{ reportId: report.id }}>
                    <Eye className="mr-1.5 h-3.5 w-3.5" /> View
                  </Link>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-xl"
                  onClick={async () => {
                    const detail = await getReportDetail(report.id);
                    if (!detail) {
                      toast.error("Unable to load this report. Please try again.");
                      return;
                    }
                    await downloadReportPdf(detail);
                  }}
                >
                  <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                </Button>
              </div>
            </article>
          ))}
        </div>
        {rows.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            {isLoading
              ? "Loading reports…"
              : reports.length === 0
                ? "No reports yet. Generate one from an inspection."
                : "No reports match the current filters."}
          </p>
        )}
      </SectionCard>
    </AppShell>
  );
}
