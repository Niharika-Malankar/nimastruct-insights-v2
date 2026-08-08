import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import AppShell from "@/components/layout/AppShell";
import SectionCard from "@/components/SectionCard";
import StatCard from "@/components/dashboard/StatCard";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useAnalyticsData } from "@/hooks/useAnalyticsData";
import { useDashboardStats } from "@/hooks/useDashboardStats";

const axis = {
  stroke: "var(--color-muted-foreground)",
  fontSize: 12,
  tickLine: false,
  axisLine: false,
};
const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid var(--color-border)",
  background: "var(--color-card)",
  fontSize: 12,
};

export default function AnalyticsPage() {
  const { stats } = useDashboardStats();
  const { data: analyticsData, isLoading } = useAnalyticsData();

  const monthlyInspections = analyticsData?.monthlyInspections ?? [];
  const defectCategories = analyticsData?.defectCategories ?? [];
  const severityBreakdown = analyticsData?.severityBreakdown ?? [];

  // Completion rate metrics from stat cards
  const totalStat = stats.find((s) => s.id === "total");
  const totalVal = parseInt(totalStat?.value ?? "0", 10);
  const activeStat = stats.find((s) => s.id === "active");
  const activeVal = parseInt(activeStat?.value ?? "0", 10);
  const reportsStat = stats.find((s) => s.id === "reports");
  const reportsVal = parseInt(reportsStat?.value ?? "0", 10);

  const completedRate = totalVal > 0 ? Math.round(((totalVal - activeVal) / totalVal) * 100) : 0;
  const reportsRate = totalVal > 0 ? Math.round((reportsVal / totalVal) * 100) : 0;

  if (isLoading) {
    return (
      <AppShell title="Analytics" subtitle="Inspection, defect and reporting performance">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-36 rounded-[1.125rem]" />
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-72 rounded-[1.125rem]" />
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Analytics" subtitle="Inspection, defect and reporting performance">
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <SectionCard title="Inspections by Month">
            <div className="h-65">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyInspections} margin={{ left: -18, right: 8, top: 8 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="var(--color-border)"
                  />
                  <XAxis dataKey="month" {...axis} />
                  <YAxis {...axis} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-muted)" }} />
                  <Bar dataKey="inspections" radius={[8, 8, 0, 0]} maxBarSize={40}>
                    {monthlyInspections.map((entry, i) => (
                      <Cell
                        key={entry.month}
                        fill={
                          i === monthlyInspections.length - 1
                            ? "var(--color-brand)"
                            : "var(--color-border)"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard title="Findings by Defect Category">
            <div className="h-65">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={defectCategories}
                  layout="vertical"
                  margin={{ left: 24, right: 16, top: 8 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                    stroke="var(--color-border)"
                  />
                  <XAxis type="number" {...axis} />
                  <YAxis type="category" dataKey="name" width={80} {...axis} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-muted)" }} />
                  <Bar
                    dataKey="value"
                    radius={[0, 8, 8, 0]}
                    maxBarSize={22}
                    fill="var(--color-brand)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard title="Findings by Severity">
            <div className="h-65">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={severityBreakdown}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={3}
                  >
                    {severityBreakdown.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard title="Report Generation Statistics">
            <div className="h-65">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyInspections} margin={{ left: -18, right: 8, top: 8 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="var(--color-border)"
                  />
                  <XAxis dataKey="month" {...axis} />
                  <YAxis {...axis} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line
                    type="monotone"
                    dataKey="reports"
                    stroke="var(--color-brand)"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="critical"
                    stroke="var(--color-critical)"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </div>

        <SectionCard title="Inspection Completion Rate">
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { label: "Completed inspections", value: completedRate },
              { label: "Reports generated per inspection", value: reportsRate },
              { label: "Reports approved", value: 63 },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm">
                  <span>{item.label}</span>
                  <span className="font-semibold text-brand">{item.value}%</span>
                </div>
                <Progress value={item.value} className="mt-2 h-2" />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
