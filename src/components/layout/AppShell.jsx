import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  ClipboardList,
  ScanLine,
  FileText,
  BarChart3,
  Settings,
  Menu,
  X,
  HardHat,
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import TopHeader from "./TopHeader";

const navItems = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "Inspections", to: "/inspections", icon: ClipboardList },
  { label: "AI Scanner", to: "/scanner", icon: ScanLine },
  { label: "Reports", to: "/reports", icon: FileText },
  { label: "Analytics", to: "/analytics", icon: BarChart3 },
  { label: "Settings", to: "/settings", icon: Settings },
];

function NavList({ pathname, onNavigate, showLabels = false }) {
  return (
    <nav className="flex flex-col gap-2" aria-label="Main navigation">
      {navItems.map((item) => {
        const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
        const Icon = item.icon;
        const link = (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-3 text-sidebar-foreground/70 transition-colors",
              "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
              showLabels ? "w-full" : "justify-center",
              active && "bg-sidebar-accent text-sidebar-accent-foreground shadow-soft",
            )}
          >
            <span className="relative flex items-center">
              {active && !showLabels && (
                <span className="absolute -left-[18px] h-6 w-1 rounded-full bg-sidebar-primary" />
              )}
              <Icon className="h-5 w-5 shrink-0" strokeWidth={1.8} />
            </span>
            {showLabels && <span className="text-sm font-medium">{item.label}</span>}
          </Link>
        );

        if (showLabels) return link;

        return (
          <Tooltip key={item.to} delayDuration={80}>
            <TooltipTrigger asChild>{link}</TooltipTrigger>
            <TooltipContent side="right">{item.label}</TooltipContent>
          </Tooltip>
        );
      })}
    </nav>
  );
}

export default function AppShell({ title, subtitle, children, contentClassName }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <TooltipProvider>
      <div className="min-h-screen w-full bg-background">
        {/* Desktop icon sidebar */}
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-[76px] flex-col items-center gap-6 bg-sidebar py-5 lg:flex">
          <Link
            to="/"
            aria-label="NimaStruct home"
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-primary-foreground"
          >
            <HardHat className="h-5 w-5" />
          </Link>
          <div className="w-full px-4">
            <NavList pathname={pathname} />
          </div>
        </aside>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-foreground/50"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div className="absolute inset-y-0 left-0 flex w-64 flex-col gap-6 bg-sidebar p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sidebar-foreground">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-primary-foreground">
                    <HardHat className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold tracking-tight">NimaStruct</span>
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                  className="rounded-lg p-2 text-sidebar-foreground/70 hover:bg-sidebar-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <NavList pathname={pathname} showLabels onNavigate={() => setMobileOpen(false)} />
            </div>
          </div>
        )}

        <div className="lg:pl-[76px]">
          <TopHeader
            title={title}
            subtitle={subtitle}
            leading={
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
                className="mr-1 rounded-xl border border-border bg-card p-2 text-foreground lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            }
          />
          <main className={cn("px-4 pb-12 pt-4 sm:px-6 lg:px-8", contentClassName)}>
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
