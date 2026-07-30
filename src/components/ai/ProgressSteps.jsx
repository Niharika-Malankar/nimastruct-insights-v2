import { Check } from "lucide-react";
import { workflowSteps } from "@/data/sampleData";
import { cn } from "@/lib/utils";

export default function ProgressSteps({ current = 0 }) {
  return (
    <ol className="flex flex-wrap items-center gap-2 sm:gap-3" aria-label="Inspection progress">
      {workflowSteps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={step} className="flex items-center gap-2">
            <span
              className={cn(
                "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium",
                done && "border-success/25 bg-success/10 text-success",
                active && "border-brand bg-brand text-primary-foreground",
                !done && !active && "border-border bg-muted text-muted-foreground",
              )}
              aria-current={active ? "step" : undefined}
            >
              {done ? <Check className="h-3.5 w-3.5" /> : <span>{index + 1}</span>}
              {step}
            </span>
            {index < workflowSteps.length - 1 && (
              <span className="hidden h-px w-4 bg-border sm:block" aria-hidden="true" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
