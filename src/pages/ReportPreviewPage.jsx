import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, ArrowLeft, HardHat, CheckCircle, XCircle, Clock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import AppShell from "@/components/layout/AppShell";
import SectionCard from "@/components/SectionCard";
import StatusBadge from "@/components/StatusBadge";
import AiDisclaimer from "@/components/AiDisclaimer";
import { Button } from "@/components/ui/button";
import {
  getReportDetail,
  getImageUrl,
  approveReport,
  rejectReport,
  submitReportForApproval,
} from "@/services/inspectionService";
import { downloadReportPdf } from "@/services/reportService";
import { useAuth } from "@/hooks/useAuth";

function Detail({ label, value }) {
  return (
    <div className="rounded-xl border border-border p-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm font-medium">{value}</dd>
    </div>
  );
}

function FindingImage({ imagePath }) {
  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(Boolean(imagePath));

  useEffect(() => {
    if (!imagePath) return;
    setLoading(true);
    getImageUrl(imagePath)
      .then((u) => setUrl(u))
      .finally(() => setLoading(false));
  }, [imagePath]);

  if (loading) {
    return (
      <div className="flex h-32 animate-pulse items-center justify-center rounded-xl border border-border bg-muted text-xs text-muted-foreground">
        Loading image…
      </div>
    );
  }

  if (url) {
    return (
      <img
        src={url}
        alt="Structural inspection image"
        className="h-32 w-full rounded-xl border border-border object-cover"
      />
    );
  }

  return (
    <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-border bg-muted text-xs text-muted-foreground">
      No image attached
    </div>
  );
}

export default function ReportPreviewPage({ reportId }) {
  const [downloading, setDownloading] = useState(false);
  const [actioning, setActioning] = useState(false);
  const { role } = useAuth();
  const queryClient = useQueryClient();

  const { data: report, isLoading } = useQuery({
    queryKey: ["report", reportId],
    queryFn: () => getReportDetail(reportId),
    enabled: Boolean(reportId),
  });

  const canApprove = role === "admin" || role === "engineer";

  const handleDownload = async () => {
    if (!report) return;
    setDownloading(true);
    try {
      await downloadReportPdf(report);
      toast.success("Report downloaded successfully.");
    } catch {
      toast.error("Unable to generate the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const handleStatusChange = async (action) => {
    if (!report) return;
    setActioning(true);
    try {
      if (action === "approve") {
        await approveReport(report.rawId);
        toast.success("Report approved.");
      } else if (action === "reject") {
        await rejectReport(report.rawId);
        toast.success("Report rejected.");
      } else if (action === "submit") {
        await submitReportForApproval(report.rawId);
        toast.success("Report submitted for approval.");
      }
      queryClient.invalidateQueries({ queryKey: ["report", reportId] });
      queryClient.invalidateQueries({ queryKey: ["reports"] });
    } catch (err) {
      toast.error(err.message ?? "Unable to update report status.");
    } finally {
      setActioning(false);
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
              <Link to="/reports">
                <ArrowLeft className="mr-1.5 h-4 w-4" /> Back to reports
              </Link>
            </Button>
          </div>
        </SectionCard>
      </AppShell>
    );
  }

  return (
    <AppShell
      title={`Report ${report.id}`}
      subtitle={`${report.building} · ${report.inspectionType}`}
    >
      <div className="space-y-4">
        {/* Top action bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button asChild variant="ghost" className="rounded-xl">
            <Link to="/reports">
              <ArrowLeft className="mr-1.5 h-4 w-4" /> Back to reports
            </Link>
          </Button>
          <div className="flex flex-wrap gap-2">
            {canApprove && report.status === "Draft" && (
              <Button
                size="sm"
                variant="outline"
                className="rounded-xl"
                onClick={() => handleStatusChange("submit")}
                disabled={actioning}
              >
                <Clock className="mr-1.5 h-4 w-4" /> Submit for Approval
              </Button>
            )}
            {canApprove && report.status === "Pending Approval" && (
              <>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-xl border-critical/30 text-critical hover:bg-critical/10"
                  onClick={() => handleStatusChange("reject")}
                  disabled={actioning}
                >
                  <XCircle className="mr-1.5 h-4 w-4" /> Reject
                </Button>
                <Button
                  size="sm"
                  className="rounded-xl bg-success text-primary-foreground hover:bg-success/90"
                  onClick={() => handleStatusChange("approve")}
                  disabled={actioning}
                >
                  <CheckCircle className="mr-1.5 h-4 w-4" /> Approve
                </Button>
              </>
            )}
            <Button className="rounded-xl" onClick={handleDownload} disabled={downloading}>
              <Download className="mr-1.5 h-4 w-4" />
              {downloading ? "Generating PDF…" : "Download PDF"}
            </Button>
          </div>
        </div>

        <SectionCard>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-primary-foreground">
                <HardHat className="h-5 w-5" />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-tight">NimaStruct</p>
                <p className="text-sm text-muted-foreground">
                  Structural Inspection &amp; Audit Report
                </p>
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
          <SectionCard
            key={`${finding.component}-${index}`}
            title={`Finding ${index + 1} — ${finding.component}`}
          >
            <div className="grid gap-4 lg:grid-cols-[180px_minmax(0,1fr)]">
              <FindingImage imagePath={finding.imagePath} />
              <div className="space-y-3">
                <div className="rounded-xl border border-brand/20 bg-brand-soft p-3">
                  <p className="text-xs font-semibold text-brand-hover">
                    AI preliminary observation · {finding.confidence} confidence
                  </p>
                  <p className="mt-1 text-sm">{finding.aiObservation}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Suggested category: {finding.aiCategory} · Suggested severity:{" "}
                    {finding.aiSeverity}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold">Engineer-verified finding</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {finding.verifiedObservation}
                  </p>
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
          <p className="mt-3 text-xs text-muted-foreground">
            Report generated on {report.generatedAt}.
          </p>
        </SectionCard>
      </div>
    </AppShell>
  );
}
