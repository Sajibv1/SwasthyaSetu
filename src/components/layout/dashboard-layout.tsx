"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CalendarDays,
  FileText,
  HeartPulse,
  LayoutDashboard,
  MessageCircle,
  Package,
  Pill,
  ShoppingBag,
  Stethoscope,
  Store,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { bengaliLabels, roleLinks } from "@/data/navigation";
import { useDemoStore } from "@/store/use-demo-store";
import type { Role } from "@/types/domain";

const icons: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  prescription: FileText,
  medication: Pill,
  pharmacy: Store,
  assistant: MessageCircle,
  health: HeartPulse,
  inventory: Package,
  orders: ShoppingBag,
  analytics: Activity,
  patients: UsersRound,
  appointments: CalendarDays,
  maternal: Stethoscope,
};

export function DashboardLayout({ role, children }: { role: Role; children: React.ReactNode }) {
  const pathname = usePathname();
  const collapsed = useDemoStore((state) => state.sidebarCollapsed);
  const language = useDemoStore((state) => state.language);
  const links = roleLinks[role].slice(0, 4);

  return (
    <div className={`app-shell${collapsed ? " sidebar-collapsed" : ""}`}>
      <AppSidebar role={role} />
      <div className="app-main">
        <AppHeader role={role} />
        {children}
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map((item) => {
          const Icon = icons[item.icon];
          const label = language === "bn" ? bengaliLabels[item.label] ?? item.label : item.label;
          const active = pathname === item.href;
          return <Link href={item.href} className={active ? "active" : ""} key={item.href} aria-current={active ? "page" : undefined}><Icon /><span>{label.split(" ")[0]}</span></Link>;
        })}
      </nav>
    </div>
  );
}

export const AppShell = DashboardLayout;
