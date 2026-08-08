import { cn } from "@/lib/utils";

const tones = {
  Completed: "bg-success/10 text-success border-success/20",
  Approved: "bg-success/10 text-success border-success/20",
  Scheduled: "bg-success/10 text-success border-success/20",
  "In Progress": "bg-brand-soft text-brand-hover border-brand/20",
  "Needs Review": "bg-warning/10 text-warning border-warning/20",
  "Pending Approval": "bg-warning/10 text-warning border-warning/20",
  Rejected: "bg-critical/10 text-critical border-critical/20",
  Draft: "bg-muted text-muted-foreground border-border",
  "High Priority": "bg-brand-soft text-brand-hover border-brand/20",
  High: "bg-brand-soft text-brand-hover border-brand/20",
  Critical: "bg-critical/10 text-critical border-critical/20",
  Moderate: "bg-warning/10 text-warning border-warning/20",
  Low: "bg-muted text-muted-foreground border-border",
};

export default function StatusBadge({ status, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        tones[status] ?? "bg-muted text-muted-foreground border-border",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
