import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import SectionCard from "@/components/SectionCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { monthlyInspections, severityBreakdown } from "@/data/sampleData";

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
  color: "var(--color-foreground)",
};

export default function InspectionAnalytics() {
  const [tab, setTab] = useState("inspections");
  const [range, setRange] = useState("Last 6 Months");

  return (
    <SectionCard
      title="Structural Inspection Analytics"
      description="Monthly inspection volume, findings and reporting output."
      action={
        <Select value={range} onValueChange={setRange}>
          <SelectTrigger className="h-9 w-[150px] rounded-xl" aria-label="Analytics date filter">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {["Last 7 Days", "Last 30 Days", "Last 6 Months", "Last 12 Months"].map((r) => (
              <SelectItem key={r} value={r}>
                {r}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      }
    >
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="rounded-xl">
          <TabsTrigger value="inspections" className="rounded-lg">
            Inspections
          </TabsTrigger>
          <TabsTrigger value="defects" className="rounded-lg">
            Defects
          </TabsTrigger>
          <TabsTrigger value="severity" className="rounded-lg">
            Severity
          </TabsTrigger>
          <TabsTrigger value="reports" className="rounded-lg">
            Reports
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="mt-5 h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {tab === "severity" ? (
            <BarChart data={severityBreakdown} margin={{ left: -18, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="name" {...axis} />
              <YAxis {...axis} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-muted)" }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={48}>
                {severityBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          ) : tab === "reports" ? (
            <LineChart data={monthlyInspections} margin={{ left: -18, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="month" {...axis} />
              <YAxis {...axis} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line
                type="monotone"
                dataKey="reports"
                stroke="var(--color-brand)"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "var(--color-brand)" }}
              />
            </LineChart>
          ) : (
            <BarChart data={monthlyInspections} margin={{ left: -18, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="month" {...axis} />
              <YAxis {...axis} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-muted)" }} />
              <Bar
                dataKey={tab === "defects" ? "defects" : "inspections"}
                radius={[8, 8, 0, 0]}
                maxBarSize={40}
              >
                {monthlyInspections.map((entry, index) => (
                  <Cell
                    key={entry.month}
                    fill={
                      index === monthlyInspections.length - 1
                        ? "var(--color-brand)"
                        : "var(--color-border)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
}
