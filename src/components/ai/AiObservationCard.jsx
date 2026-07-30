import { Check, Pencil, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import AiDisclaimer from "@/components/AiDisclaimer";
import StatusBadge from "@/components/StatusBadge";

function Field({ label, value }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  );
}

export default function AiObservationCard({ result, loading, error, onAccept, onEdit, onReject }) {
  if (loading) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Analyzing structural image…</p>
        <Skeleton className="h-20 rounded-xl" />
        <div className="grid gap-3 sm:grid-cols-3">
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-16 rounded-xl" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <p className="rounded-xl border border-critical/20 bg-critical/10 px-3 py-2 text-sm text-critical">
        AI analysis could not be completed. Please try again.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-dashed border-border bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground">
        Upload a structural image and run AI analysis to see preliminary observations here.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-brand/20 bg-brand-soft p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Sparkles className="h-4 w-4 text-brand" />
          <span className="text-sm font-semibold">Possible visible condition</span>
          <StatusBadge status="Needs Review" />
        </div>
        <p className="mt-2 text-sm">{result.observation}</p>
        <p className="mt-1 text-xs text-muted-foreground">{result.notes}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Suggested defect category" value={result.category} />
        <Field label="Suggested severity" value={result.severity} />
        <Field label="AI confidence" value={`${result.confidence}%`} />
      </div>

      <p className="text-xs font-medium text-warning">
        AI-generated observations are preliminary. Engineer verification is required.
      </p>
      <AiDisclaimer />

      <div className="flex flex-wrap gap-2">
        <Button className="rounded-xl" onClick={onAccept}>
          <Check className="mr-1.5 h-4 w-4" /> Accept
        </Button>
        <Button variant="secondary" className="rounded-xl" onClick={onEdit}>
          <Pencil className="mr-1.5 h-4 w-4" /> Edit
        </Button>
        <Button variant="outline" className="rounded-xl" onClick={onReject}>
          <X className="mr-1.5 h-4 w-4" /> Reject
        </Button>
      </div>
    </div>
  );
}
