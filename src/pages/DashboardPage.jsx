import { useEffect, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import StatCard from "@/components/dashboard/StatCard";
import InspectionFocus from "@/components/dashboard/InspectionFocus";
import AiInsights from "@/components/dashboard/AiInsights";
import StartInspectionCard from "@/components/dashboard/StartInspectionCard";
import InspectionSchedule from "@/components/dashboard/InspectionSchedule";
import InspectionAnalytics from "@/components/analytics/InspectionAnalytics";
import InspectionTable from "@/components/inspections/InspectionTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardStats } from "@/hooks/useDashboardStats";

function DashboardSkeleton() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-[148px] rounded-[1.125rem]" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-[320px] rounded-[1.125rem] lg:col-span-2" />
        <Skeleton className="h-[320px] rounded-[1.125rem]" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const { stats } = useDashboardStats();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AppShell title="Dashboard" subtitle="Structural inspection overview">
      {loading ? (
        <DashboardSkeleton />
      ) : (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.id} stat={stat} />
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <InspectionFocus />
              <AiInsights />
            </div>
            <div className="space-y-4">
              <StartInspectionCard />
              <InspectionSchedule />
            </div>
          </div>

          <InspectionAnalytics />
          <InspectionTable />
        </div>
      )}
    </AppShell>
  );
}
