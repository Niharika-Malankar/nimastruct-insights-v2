import { FileDown, Save, ShieldCheck } from "lucide-react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { workflowSteps } from "@/data/sampleData";
import { cn } from "@/lib/utils";

export default function InspectionSummaryPanel({
  inspection,
  step,
  onSaveDraft,
  onReview,
  onGenerateReport,
  generating,
}) {
  const percent = Math.round((step / workflowSteps.length) * 100);

  return (
    <aside className="card-surface flex flex-col gap-5 p-5">
      <div>
        <h2 className="text-base font-semibold tracking-tight">
          {inspection.building} – {inspection.type}
        </h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {[inspection.buildingType, inspection.age, inspection.location].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Inspection Progress</span>
          <span className="font-semibold text-brand">{percent}%</span>
        </div>
        <Progress value={percent} className="mt-2 h-2" />
      </div>

      <ol className="space-y-2">
        {workflowSteps.map((label, index) => {
          const done = index < step;
          const active = index === step;
          return (
            <li
              key={label}
              className={cn(
                "flex items-center gap-3 rounded-xl border border-border px-3 py-2 text-sm",
                active && "border-brand/30 bg-brand-soft",
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-xs",
                  done && "bg-success text-primary-foreground",
                  active && "bg-brand text-primary-foreground",
                  !done && !active && "bg-muted text-muted-foreground",
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
              </span>
              <span className={cn(done && "text-muted-foreground")}>{label}</span>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-2">
        <Button variant="outline" className="rounded-xl" onClick={onSaveDraft}>
          <Save className="mr-1.5 h-4 w-4" /> Save Draft
        </Button>
        <Button variant="secondary" className="rounded-xl" onClick={onReview}>
          <ShieldCheck className="mr-1.5 h-4 w-4" /> Review Inspection
        </Button>
        <Button className="rounded-xl" onClick={onGenerateReport} disabled={generating}>
          <FileDown className="mr-1.5 h-4 w-4" />
          {generating ? "Generating report…" : "Generate Report"}
        </Button>
      </div>
    </aside>
  );
}
