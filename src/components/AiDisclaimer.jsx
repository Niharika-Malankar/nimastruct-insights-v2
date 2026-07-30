import { ShieldAlert } from "lucide-react";
import { AI_DISCLAIMER } from "@/data/sampleData";
import { cn } from "@/lib/utils";

export default function AiDisclaimer({ className, compact = false }) {
  return (
    <p
      role="note"
      className={cn(
        "flex gap-2 rounded-xl border border-brand/20 bg-brand-soft px-3 py-2 text-xs leading-relaxed text-brand-hover",
        compact && "text-[11px]",
        className,
      )}
    >
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{AI_DISCLAIMER}</span>
    </p>
  );
}
