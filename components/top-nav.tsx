"use client";
import { LayoutDashboard, Users2, Handshake, ListChecks, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: false },
  { label: "Customers", icon: Users2, active: true },
  { label: "Deals", icon: Handshake, active: false },
  { label: "Tasks", icon: ListChecks, active: false },
  { label: "Reports", icon: BarChart3, active: false },
];

export function TopNav() {
  return (
    <header className="border-b border-border bg-card sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-14 gap-6">
          <div className="flex items-center gap-2 shrink-0">
            <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-bold">C</span>
            </div>
            <span className="font-semibold tracking-tight">CRM Dashboard</span>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors",
                  item.active
                    ? "bg-secondary text-secondary-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                )}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold">
              PS
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
