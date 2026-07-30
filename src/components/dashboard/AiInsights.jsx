import { Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import AiDisclaimer from "@/components/AiDisclaimer";

export default function AiInsights() {
  return (
    <section className="card-surface border-brand/20 bg-brand-soft p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </span>
        <h2 className="text-base font-semibold tracking-tight">AI Insights &amp; Priority Actions</h2>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-foreground">
        <li className="rounded-xl bg-card px-3 py-2 shadow-soft">
          3 inspections require engineer verification.
        </li>
        <li className="rounded-xl bg-card px-3 py-2 shadow-soft">
          Possible visible cracking detected in Green View Society.
        </li>
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button asChild size="sm" className="rounded-xl">
          <Link to="/scanner">View Details</Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="rounded-xl bg-card">
          <Link to="/inspections">Review All</Link>
        </Button>
      </div>
      <AiDisclaimer className="mt-4 border-brand/25 bg-card" compact />
    </section>
  );
}
