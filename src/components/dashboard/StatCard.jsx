import { Activity, ClipboardList, FileText, TriangleAlert, TrendingUp } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

const icons = { Activity, ClipboardList, FileText, TriangleAlert };

export default function StatCard({ stat }) {
  const Icon = icons[stat.icon] ?? Activity;
  const brand = stat.tone === "brand";
  const data = stat.trend.map((v, i) => ({ i, v }));
  const stroke = brand
    ? "var(--color-primary-foreground)"
    : stat.tone === "critical"
      ? "var(--color-critical)"
      : "var(--color-brand)";

  return (
    <article
      className={cn(
        "card-surface flex flex-col gap-4 p-5",
        brand && "border-transparent bg-brand text-primary-foreground",
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-muted text-foreground",
            brand && "border-white/25 bg-white/15 text-primary-foreground",
          )}
        >
          <Icon className="h-4 w-4" strokeWidth={1.8} />
        </span>
        <span
          className={cn(
            "text-xs font-medium text-muted-foreground",
            brand && "text-primary-foreground/85",
          )}
        >
          {stat.label}
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
        <div className="min-w-0">
          <p className="text-3xl font-semibold tracking-tight">{stat.value}</p>
          <p
            className={cn(
              "mt-1 flex items-center gap-1 text-xs",
              brand ? "text-primary-foreground/85" : "text-muted-foreground",
            )}
          >
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
            {stat.change}
          </p>
        </div>
        <div className="h-12 w-24 shrink-0" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, bottom: 0, left: 0, right: 0 }}>
              <defs>
                <linearGradient id={`sp-${stat.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={stroke} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={stroke} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={stroke}
                strokeWidth={2}
                fill={`url(#sp-${stat.id})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </article>
  );
}
