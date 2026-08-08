import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { overviewStats as fallbackStats } from "@/data/sampleData";

export function useDashboardStats() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      const [totalRes, activeRes, priorityRes, reportsRes, allInspRes] = await Promise.all([
        supabase.from("inspections").select("*", { count: "exact", head: true }),
        supabase
          .from("inspections")
          .select("*", { count: "exact", head: true })
          .in("status", ["In Progress", "Needs Review", "High Priority", "Critical"]),
        supabase
          .from("findings")
          .select("*", { count: "exact", head: true })
          .in("final_severity", ["High", "Critical"]),
        supabase.from("reports").select("*", { count: "exact", head: true }),
        supabase.from("inspections").select("created_at"),
      ]);

      const total = totalRes.count ?? 0;
      const active = activeRes.count ?? 0;
      const priority = priorityRes.count ?? 0;
      const reports = reportsRes.count ?? 0;

      // Build 8-point monthly trend for sparklines
      const now = new Date();
      const monthCounts = {};
      (allInspRes.data ?? []).forEach((r) => {
        const d = new Date(r.created_at);
        const key = `${d.getFullYear()}-${d.getMonth()}`;
        monthCounts[key] = (monthCounts[key] ?? 0) + 1;
      });
      const trend = Array.from({ length: 8 }, (_, i) => {
        const d = new Date(now.getFullYear(), now.getMonth() - (7 - i), 1);
        return monthCounts[`${d.getFullYear()}-${d.getMonth()}`] ?? 0;
      });

      // If no data at all yet, return fallback sample data
      if (total === 0 && reports === 0) return null;

      return [
        {
          id: "total",
          label: "Total Inspections",
          value: String(total),
          change: `${total} inspection${total !== 1 ? "s" : ""} recorded`,
          tone: "neutral",
          icon: "ClipboardList",
          trend,
        },
        {
          id: "active",
          label: "Active Inspections",
          value: String(active).padStart(2, "0"),
          change: active > 0 ? `${active} in progress or needs review` : "No active inspections",
          tone: "brand",
          icon: "Activity",
          trend,
        },
        {
          id: "priority",
          label: "High-Priority Findings",
          value: String(priority).padStart(2, "0"),
          change: priority > 0 ? `${priority} require review` : "No high-priority findings",
          tone: "critical",
          icon: "TriangleAlert",
          trend,
        },
        {
          id: "reports",
          label: "Reports Generated",
          value: String(reports),
          change: `${reports} report${reports !== 1 ? "s" : ""} generated`,
          tone: "neutral",
          icon: "FileText",
          trend,
        },
      ];
    },
  });

  return { stats: data ?? fallbackStats, isLoading };
}
