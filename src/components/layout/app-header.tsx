"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ChevronDown, PanelLeftClose, PanelLeftOpen, Search } from "lucide-react";
import { NotificationDropdown } from "@/components/layout/notification-dropdown";
import { bengaliLabels, roleLinks, roleNames } from "@/data/navigation";
import { useDemoStore } from "@/store/use-demo-store";
import type { Role } from "@/types/domain";

const destinations = Object.values(roleLinks).flat();

export function AppHeader({ role }: { role: Role }) {
  const pathname = usePathname();
  const router = useRouter();
  const language = useDemoStore((state) => state.language);
  const toggleLanguage = useDemoStore((state) => state.toggleLanguage);
  const collapsed = useDemoStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useDemoStore((state) => state.toggleSidebar);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const current = destinations.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
  const translate = (label: string) => (language === "bn" ? bengaliLabels[label] ?? label : label);
  const results = useMemo(
    () => destinations.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())).slice(0, 5),
    [query],
  );

  return (
    <header className="app-header">
      <div className="header-leading">
        <button className="header-icon sidebar-toggle" type="button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} onClick={toggleSidebar}>
          {collapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
        </button>
        <div className="breadcrumb"><span>{language === "bn" ? "ওয়ার্কস্পেস" : "Workspace"}</span><span> / </span><b>{translate(current?.label ?? "Overview")}</b></div>
      </div>
      <div className="header-actions">
        <div className="search-box">
          <Search size={14} aria-hidden="true" />
          <input
            aria-label="Search pages"
            placeholder={language === "bn" ? "পৃষ্ঠা খুঁজুন..." : "Search pages..."}
            value={query}
            onFocus={() => setOpen(true)}
            onBlur={() => window.setTimeout(() => setOpen(false), 150)}
            onChange={(event) => { setQuery(event.target.value); setOpen(true); }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && results[0]) router.push(results[0].href);
              if (event.key === "Escape") setOpen(false);
            }}
          />
          {open && query ? (
            <div className="search-popover">
              {results.length ? results.map((item) => (
                <Link href={item.href} key={item.href} onMouseDown={() => { setOpen(false); setQuery(""); }}>{item.label}</Link>
              )) : <span className="search-empty">No matching pages</span>}
            </div>
          ) : null}
        </div>
        <button className="header-language" type="button" aria-label="Toggle interface language" onClick={toggleLanguage}>{language === "en" ? "EN" : "বাং"} <ChevronDown size={11} /></button>
        <NotificationDropdown />
        <select className="role-switch" aria-label="Switch demo workspace" value={role} onChange={(event) => {
          const next = roleLinks[event.target.value as Role]?.[0];
          if (next) router.push(next.href);
        }}>
          {Object.entries(roleNames).map(([value, label]) => <option value={value} key={value}>{translate(label)}</option>)}
        </select>
      </div>
    </header>
  );
}
