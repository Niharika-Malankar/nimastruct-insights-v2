import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, ArrowLeft, HardHat } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import AppShell from "@/components/layout/AppShell";
import SectionCard from "@/components/SectionCard";
import StatusBadge from "@/components/StatusBadge";
import AiDisclaimer from "@/components/AiDisclaimer";
import { Button } from "@/components/ui/button";
import { getReportDetail } from "@/services/inspectionService";
import { downloadReportPdf } from "@/services/reportService";

function Detail({ label, value }) {
  return (
    <div className="rounded-xl border border-border p-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm font-medium">{value}</dd>
    </div>
  );
}

export default function ReportPreviewPage({ reportId }) {
  const [downloading, setDownloading] = useState(false);
  const { data: report, isLoading } = useQuery({
    queryKey: ["report", reportId],
    queryFn: () => getReportDetail(reportId),
    enabled: Boolean(reportId),
  });

  const handleDownload = async () => {
    if (!report) return;
    setDownloading(true);
    try {
      await downloadReportPdf(report);
      toast.success("Report generated successfully.");
    } catch {
      toast.error("Unable to generate the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  if (!report) {
    return (
      <AppShell title="Report" subtitle="Structural inspection and audit report">
        <SectionCard>
          <p className="py-10 text-center text-sm text-muted-foreground">
            {isLoading ? "Loading report…" : "This report could not be found."}
          </p>
          <div className="flex justify-center">
            <Button asChild variant="outline" className="rounded-xl">
              <Link to="/reports"><ArrowLeft className="mr-1.5 h-4 w-4" /> Back to reports</Link>
            </Button>
          </div>
        </SectionCard>
      </AppShell>
    );
  }

  return (
    <AppShell title={`Report ${report.id}`} subtitle={`${report.building} · ${report.inspectionType}`}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button asChild variant="ghost" className="rounded-xl">
            <Link to="/reports"><ArrowLeft className="mr-1.5 h-4 w-4" /> Back to reports</Link>
          </Button>
          <Button className="rounded-xl" onClick={handleDownload} disabled={downloading}>
            <Download className="mr-1.5 h-4 w-4" />
            {downloading ? "Generating PDF…" : "Download PDF"}
          </Button>
        </div>

        <SectionCard>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-primary-foreground">
                <HardHat className="h-5 w-5" />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-tight">NimaStruct</p>
                <p className="text-sm text-muted-foreground">Structural Inspection &amp; Audit Report</p>
              </div>
            </div>
            <StatusBadge status={report.status} />
          </div>

          <h3 className="mt-5 text-sm font-semibold">Building Details</h3>
          <dl className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Detail label="Building" value={report.building} />
            <Detail label="Location" value={report.location} />
            <Detail label="Building type" value={report.buildingType} />
            <Detail label="Building age" value={report.buildingAge} />
            <Detail label="Owner / authority" value={report.owner} />
            <Detail label="Inspection date" value={report.inspectionDate} />
            <Detail label="Inspection type" value={report.inspectionType} />
            <Detail label="Report ID" value={report.id} />
          </dl>

          <h3 className="mt-6 text-sm font-semibold">Inspector Details</h3>
          <dl className="mt-2 grid gap-3 sm:grid-cols-3">
            <Detail label="Engineer" value={report.inspector} />
            <Detail label="Licence" value={report.licence} />
            <Detail label="Inspection ID" value={report.inspectionId} />
          </dl>

          <h3 className="mt-6 text-sm font-semibold">Inspection Summary</h3>
          <p className="mt-2 text-sm text-muted-foreground">{report.summary}</p>
        </SectionCard>

        {report.findings.map((finding, index) => (
          <SectionCard key={finding.component} title={`Finding ${index + 1} — ${finding.component}`}>
            <div className="grid gap-4 lg:grid-cols-[180px_minmax(0,1fr)]">
              <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-border bg-muted text-xs text-muted-foreground">
                Inspection image
              </div>
              <div className="space-y-3">
                <div className="rounded-xl border border-brand/20 bg-brand-soft p-3">
                  <p className="text-xs font-semibold text-brand-hover">
                    AI preliminary observation · {finding.confidence} confidence
                  </p>
                  <p className="mt-1 text-sm">{finding.aiObservation}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Suggested category: {finding.aiCategory} · Suggested severity: {finding.aiSeverity}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold">Engineer-verified finding</p>
                  <p className="mt-1 text-sm text-muted-foreground">{finding.verifiedObservation}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={finding.finalSeverity} />
                  <span className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                    {finding.category}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold">Recommendation</p>
                  <p className="mt-1 text-sm text-muted-foreground">{finding.recommendation}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold">Engineer remarks</p>
                  <p className="mt-1 text-sm text-muted-foreground">{finding.remarks}</p>
                </div>
              </div>
            </div>
          </SectionCard>
        ))}

        <SectionCard title="Final Report Summary">
          <p className="text-sm text-muted-foreground">{report.conclusion}</p>
          <AiDisclaimer className="mt-4" />
          <p className="mt-3 text-xs text-muted-foreground">Report generated on {report.generatedAt}.</p>
        </SectionCard>
      </div>
    </AppShell>
  );
}
