"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowLeft,
  Bell,
  CalendarDays,
  ChevronDown,
  FileText,
  HeartPulse,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Pill,
  Search,
  Settings,
  ShoppingBag,
  Stethoscope,
  Store,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { roleLinks, roleNames, type Role } from "@/data/demo-data";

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

const destinations = [
  { label: "Patient overview", href: "/patient/dashboard" },
  { label: "Prescription scanner", href: "/patient/prescriptions" },
  { label: "Find a pharmacy", href: "/patient/pharmacies" },
  { label: "Pharmacy dashboard", href: "/pharmacy/dashboard" },
  { label: "Doctor dashboard", href: "/doctor/dashboard" },
  { label: "Maternal care", href: "/health-worker/maternal" },
  { label: "Admin dashboard", href: "/admin/dashboard" },
];

const bengaliLabels: Record<string, string> = {
  "Patient": "রোগী",
  "Pharmacy": "ফার্মেসি",
  "Doctor": "ডাক্তার",
  "Health worker": "স্বাস্থ্যকর্মী",
  "Admin": "অ্যাডমিন",
  "Overview": "সারসংক্ষেপ",
  "Prescriptions": "প্রেসক্রিপশন",
  "My medications": "আমার ওষুধ",
  "Find a pharmacy": "ফার্মেসি খুঁজুন",
  "Health assistant": "স্বাস্থ্য সহায়ক",
  "Health records": "স্বাস্থ্য রেকর্ড",
  "Inventory": "ইনভেন্টরি",
  "Orders": "অর্ডার",
  "Demand insights": "চাহিদার বিশ্লেষণ",
  "Patients": "রোগীরা",
  "Appointments": "অ্যাপয়েন্টমেন্ট",
  "Maternal care": "মাতৃস্বাস্থ্য",
};

export function AppShell({
  role,
  section,
  children,
}: {
  role: Role;
  section: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showWorkspaceMenu, setShowWorkspaceMenu] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"en" | "bn">("en");
  const workspaceSwitcherRef = useRef<HTMLDivElement>(null);
  const currentLabel = roleLinks[role].find((item) => item.href === pathname)?.label ?? section;
  const translate = (label: string) => language === "bn" ? bengaliLabels[label] ?? label : label;
  const searchResults = useMemo(
    () => destinations.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())).slice(0, 4),
    [query],
  );
  const mobileLinks = roleLinks[role].slice(0, 4);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!showWorkspaceMenu) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !workspaceSwitcherRef.current?.contains(event.target)) {
        setShowWorkspaceMenu(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowWorkspaceMenu(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showWorkspaceMenu]);

  function switchRole(nextRole: string) {
    setShowWorkspaceMenu(false);
    if (nextRole === role) return;
    const target = roleLinks[nextRole as Role]?.[0];
    if (target) router.push(target.href);
  }

  function goBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push(roleLinks[role][0].href);
  }

  return (
    <div className={`app-shell${sidebarCollapsed ? " sidebar-collapsed" : ""}${mobileMenuOpen ? " mobile-menu-open" : ""}`}>
      <button type="button" className="sidebar-backdrop" aria-label="Close navigation menu" onClick={() => setMobileMenuOpen(false)} />
      <aside className="app-sidebar">
        <div className="sidebar-top-row">
          <Link href="/" className="brand-lockup sidebar-brand" onClick={() => setMobileMenuOpen(false)}>
            <span className="brand-mark"><HeartPulse size={19} strokeWidth={2.5} /></span>
            <span><strong>SwasthyaSetu</strong><small>স্বাস্থ্যসেতু</small></span>
          </Link>
          <button type="button" className="sidebar-close" aria-label="Close navigation menu" onClick={() => setMobileMenuOpen(false)}>
            <X size={17} />
          </button>
        </div>
        <div className="search-box drawer-search">
          <Search size={14} aria-hidden="true" />
          <input
            aria-label="Search SwasthyaSetu"
            placeholder={language === "bn" ? "পৃষ্ঠা খুঁজুন..." : "Search pages..."}
            value={query}
            onFocus={() => setShowSearch(true)}
            onChange={(event) => { setQuery(event.target.value); setShowSearch(true); }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && searchResults[0]) {
                setMobileMenuOpen(false);
                router.push(searchResults[0].href);
              }
              if (event.key === "Escape") setShowSearch(false);
            }}
          />
          {showSearch && query && (
            <div className="search-popover">
              {searchResults.length ? searchResults.map((item) => (
                <Link href={item.href} key={item.href} onClick={() => { setShowSearch(false); setQuery(""); setMobileMenuOpen(false); }}>
                  <Search size={12} />{item.label}
                </Link>
              )) : <span className="search-empty">No matching pages</span>}
            </div>
          )}
        </div>
        <div className="sidebar-role">{language === "bn" ? `${translate(roleNames[role])} ওয়ার্কস্পেস` : `${roleNames[role].toUpperCase()} WORKSPACE`}</div>
        <nav className="sidebar-nav" aria-label={`${roleNames[role]} navigation`}>
          {roleLinks[role].map((item) => {
            const Icon = icons[item.icon];
            const active = pathname === item.href;
            return (
              <Link className={`sidebar-link${active ? " active" : ""}`} href={item.href} key={item.href} onClick={() => setMobileMenuOpen(false)}>
                <Icon aria-hidden="true" />
                <span>{translate(item.label)}</span>
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <b>Here for your health</b>
            <p>Need a little guidance finding your way?</p>
            <Link href="/patient/assistant" onClick={() => setMobileMenuOpen(false)}>Visit health assistant →</Link>
          </div>
          <div className="profile-mini">
            <span className="profile-avatar">{role === "pharmacy" ? "GC" : role === "doctor" ? "DR" : role === "health-worker" ? "CH" : role === "admin" ? "AD" : "SR"}</span>
            <span className="profile-info"><b>{role === "pharmacy" ? "Green Cross" : role === "doctor" ? "Dr. A. Rahman" : role === "health-worker" ? "Community care" : role === "admin" ? "Administrator" : "Samira Rahman"}</b><small>{roleNames[role]} account</small></span>
            <button type="button" aria-label="Profile settings" onClick={() => toast.info("Profile settings are not available yet.")}><Settings size={14} /></button>
          </div>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-header">
          <div className="header-leading">
            <button className="header-icon mobile-drawer-toggle" type="button" aria-label="Open navigation menu" aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(true)}>
              <Menu size={18} />
            </button>
            <button className="header-icon sidebar-toggle" type="button" aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!sidebarCollapsed} onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
              {sidebarCollapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
            </button>
            <button className="header-back" type="button" onClick={goBack}><ArrowLeft size={15} /> Back</button>
            <div className="breadcrumb"><span>{language === "bn" ? "ওয়ার্কস্পেস" : "Workspace"}</span><span> / </span><b>{translate(currentLabel)}</b></div>
          </div>
          <div className="header-actions">
            <div className="search-box">
              <Search size={14} aria-hidden="true" />
              <input
                aria-label="Search SwasthyaSetu"
                placeholder={language === "bn" ? "পৃষ্ঠা খুঁজুন..." : "Search pages..."}
                value={query}
                onFocus={() => setShowSearch(true)}
                onChange={(event) => { setQuery(event.target.value); setShowSearch(true); }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && searchResults[0]) router.push(searchResults[0].href);
                  if (event.key === "Escape") setShowSearch(false);
                }}
              />
              {showSearch && query && (
                <div className="search-popover">
                  {searchResults.length ? searchResults.map((item) => (
                    <Link href={item.href} key={item.href} onClick={() => { setShowSearch(false); setQuery(""); }}>
                      <Search size={12} />{item.label}
                    </Link>
                  )) : <span className="search-empty">No matching pages</span>}
                </div>
              )}
            </div>
            <button className="header-language" type="button" aria-label="Toggle interface language" onClick={() => setLanguage(language === "en" ? "bn" : "en")}>{language === "en" ? "EN" : "বাং"} <ChevronDown size={11} /></button>
            <div className="notification-wrap">
              <button className="header-icon" type="button" aria-label="Notifications" aria-expanded={showNotifications} onClick={() => setShowNotifications(!showNotifications)}>
                <Bell size={16} /><span className="header-notice" />
              </button>
              {showNotifications && <div className="notification-popover"><b>Notifications</b><p><span className="notification-dot" />Your 12:30 PM medication reminder is coming up.</p><p><span className="notification-dot blue" />You have an upcoming care visit this week.</p></div>}
            </div>
            <div
              className="workspace-switcher"
              ref={workspaceSwitcherRef}
              onBlur={(event) => {
                if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setShowWorkspaceMenu(false);
              }}
            >
              <button
                className="role-switch"
                type="button"
                aria-label="Switch workspace"
                aria-haspopup="true"
                aria-expanded={showWorkspaceMenu}
                aria-controls="workspace-switcher-menu"
                onClick={() => setShowWorkspaceMenu((open) => !open)}
              >
                <span>{translate(roleNames[role])} {language === "bn" ? "ভিউ" : "view"}</span>
                <ChevronDown size={11} aria-hidden="true" />
              </button>
              {showWorkspaceMenu && <div className="workspace-menu" id="workspace-switcher-menu" role="group" aria-label="Choose a workspace">
                {Object.entries(roleNames).map(([value, label]) => (
                  <button
                    className="workspace-option"
                    type="button"
                    aria-pressed={value === role}
                    key={value}
                    onClick={() => switchRole(value)}
                  >
                    {translate(label)} {language === "bn" ? "ভিউ" : "view"}
                  </button>
                ))}
              </div>}
            </div>
          </div>
        </header>
        {children}
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {mobileLinks.map((item) => {
          const Icon = icons[item.icon];
          return <Link href={item.href} className={pathname === item.href ? "active" : ""} key={item.href}><Icon /><span>{translate(item.label.split(" ")[0])}</span></Link>;
        })}
      </nav>
    </div>
  );
}

