import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import InspectionTable from "@/components/inspections/InspectionTable";
import StatCard from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { useDashboardStats } from "@/hooks/useDashboardStats";

export default function InspectionsPage() {
  const { stats } = useDashboardStats();

  return (
    <AppShell title="Inspections" subtitle="All structural inspections and their current status">
      <div className="space-y-4">
        <div className="flex justify-end">
          <Button asChild className="w-full rounded-xl sm:w-auto">
            <Link to="/scanner">
              <Plus className="mr-1.5 h-4 w-4" /> New Inspection
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
        <InspectionTable
          title="All Inspections"
          description="Search, filter and act on every inspection record."
        />
      </div>
    </AppShell>
  );
}
