import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  monthlyInspections as fallbackMonthly,
  defectCategories as fallbackDefects,
  severityBreakdown as fallbackSeverity,
} from "@/data/sampleData";

export function useAnalyticsData() {
  return useQuery({
    queryKey: ["analyticsData"],
    queryFn: async () => {
      const now = new Date();
      const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1).toISOString();

      const [inspRes, findingsRecentRes, reportsRes, allFindingsRes] = await Promise.all([
        supabase.from("inspections").select("created_at").gte("created_at", sixMonthsAgo),
        supabase
          .from("findings")
          .select("created_at, final_severity, defect_category")
          .gte("created_at", sixMonthsAgo),
        supabase.from("reports").select("generated_at").gte("generated_at", sixMonthsAgo),
        supabase.from("findings").select("defect_category, final_severity"),
      ]);

      const inspData = inspRes.data ?? [];
      const findingsData = findingsRecentRes.data ?? [];
      const reportsData = reportsRes.data ?? [];
      const allFindingsData = allFindingsRes.data ?? [];

      const hasData = inspData.length > 0 || allFindingsData.length > 0;
      if (!hasData) {
        return {
          monthlyInspections: fallbackMonthly,
          defectCategories: fallbackDefects,
          severityBreakdown: fallbackSeverity,
          hasRealData: false,
        };
      }

      // --- Monthly breakdown (last 6 months) ---
      const months = Array.from({ length: 6 }, (_, i) => {
        const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
        return {
          label: d.toLocaleString("default", { month: "short" }),
          year: d.getFullYear(),
          month: d.getMonth(),
        };
      });

      const monthlyInspections = months.map(({ label, year, month }) => {
        const inMonth = (arr, dateField) =>
          arr.filter((r) => {
            const d = new Date(r[dateField]);
            return d.getFullYear() === year && d.getMonth() === month;
          }).length;

        return {
          month: label,
          inspections: inMonth(inspData, "created_at"),
          defects: inMonth(findingsData, "created_at"),
          reports: inMonth(reportsData, "generated_at"),
          critical: findingsData.filter((r) => {
            const d = new Date(r.created_at);
            return (
              d.getFullYear() === year && d.getMonth() === month && r.final_severity === "Critical"
            );
          }).length,
        };
      });

      // --- Defect categories (all time) ---
      const catCounts = {};
      allFindingsData.forEach((f) => {
        const cat = f.defect_category ?? "Other";
        catCounts[cat] = (catCounts[cat] ?? 0) + 1;
      });
      const defectCategories = Object.entries(catCounts)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);

      // --- Severity breakdown (all time) ---
      const sevColors = {
        Low: "var(--color-chart-5)",
        Moderate: "var(--color-warning)",
        High: "var(--color-brand)",
        Critical: "var(--color-critical)",
      };
      const sevCounts = { Low: 0, Moderate: 0, High: 0, Critical: 0 };
      allFindingsData.forEach((f) => {
        if (f.final_severity && sevCounts[f.final_severity] !== undefined) {
          sevCounts[f.final_severity]++;
        }
      });
      const severityBreakdown = Object.entries(sevCounts).map(([name, value]) => ({
        name,
        value,
        color: sevColors[name],
      }));

      return { monthlyInspections, defectCategories, severityBreakdown, hasRealData: true };
    },
  });
}
