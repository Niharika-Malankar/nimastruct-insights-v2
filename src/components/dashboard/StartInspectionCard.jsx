import { ImagePlus, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export default function StartInspectionCard() {
  return (
    <section className="relative overflow-hidden rounded-[1.125rem] bg-brand p-6 text-primary-foreground shadow-card">
      <div
        className="grid-pattern pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rotate-12 border-2 border-white/20"
        aria-hidden="true"
      />
      <div className="relative">
        <h2 className="text-lg font-semibold tracking-tight">Start New Inspection</h2>
        <p className="mt-2 max-w-sm text-sm text-primary-foreground/85">
          Add building details, upload inspection images, and receive AI-assisted preliminary
          observations.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild variant="secondary" className="rounded-xl">
            <Link to="/scanner">
              <Plus className="mr-1.5 h-4 w-4" /> Start Inspection
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-xl border-white/40 bg-transparent text-primary-foreground hover:bg-white/15 hover:text-primary-foreground"
          >
            <Link to="/scanner">
              <ImagePlus className="mr-1.5 h-4 w-4" /> Upload Image
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
