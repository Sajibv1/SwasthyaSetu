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
  Settings,
  ShoppingBag,
  Stethoscope,
  Store,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { bengaliLabels, roleLinks, roleNames } from "@/data/navigation";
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

const profiles: Record<Role, { initials: string; name: string }> = {
  patient: { initials: "SR", name: "Samira Rahman" },
  pharmacy: { initials: "GC", name: "Green Cross" },
  doctor: { initials: "DR", name: "Dr. A. Rahman" },
  "health-worker": { initials: "NA", name: "Nasreen Akter" },
  admin: { initials: "AD", name: "Demo admin" },
};

export function AppSidebar({ role }: { role: Role }) {
  const pathname = usePathname();
  const language = useDemoStore((state) => state.language);
  const translate = (label: string) => (language === "bn" ? bengaliLabels[label] ?? label : label);
  const profile = profiles[role];

  return (
    <aside className="app-sidebar">
      <Link href="/" className="brand-lockup sidebar-brand">
        <span className="brand-mark"><HeartPulse size={19} strokeWidth={2.5} /></span>
        <span><strong>SwasthyaSetu</strong><small>স্বাস্থ্যসেতু</small></span>
      </Link>
      <div className="sidebar-role">{language === "bn" ? `${translate(roleNames[role])} ওয়ার্কস্পেস` : `${roleNames[role].toUpperCase()} WORKSPACE`}</div>
      <nav className="sidebar-nav" aria-label={`${roleNames[role]} navigation`}>
        {roleLinks[role].map((item) => {
          const Icon = icons[item.icon];
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link className={`sidebar-link${active ? " active" : ""}`} href={item.href} key={item.href} aria-current={active ? "page" : undefined}>
              <Icon aria-hidden="true" /><span>{translate(item.label)}</span>
            </Link>
          );
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card">
          <b>{language === "bn" ? "স্বাস্থ্য সহায়তা" : "Here for your health"}</b>
          <p>{language === "bn" ? "সাধারণ তথ্যের জন্য সহায়ক দেখুন।" : "Need a little guidance finding your way?"}</p>
          <Link href="/patient/assistant">{language === "bn" ? "স্বাস্থ্য সহায়ক →" : "Visit health assistant →"}</Link>
        </div>
        <div className="profile-mini">
          <span className="profile-avatar">{profile.initials}</span>
          <span className="profile-info"><b>{profile.name}</b><small>{roleNames[role]} demo account</small></span>
          <button type="button" aria-label="Profile settings" onClick={() => toast.info("Profile settings stay inside this demo.")}><Settings size={14} /></button>
        </div>
      </div>
    </aside>
  );
}
