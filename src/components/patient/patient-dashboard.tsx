"use client";

import Link from "next/link";
import { ArrowRight, BellRing, CalendarDays, Check, CheckCircle2, FileText, MapPin, MessageCircle, Pill, Upload } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { PageHeading, Panel } from "@/components/dashboard/widgets";
import { Button } from "@/components/ui/button";
import { ChartCard } from "@/components/ui/chart-card";
import { StatGrid } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { adherenceData, previousAdherenceData } from "@/data/mock-health-records";
import { appointments } from "@/data/mock-appointments";
import { useDemoStore } from "@/store/use-demo-store";
import { useState } from "react";

export function PatientDashboard() {
  const reminders = useDemoStore((state) => state.reminders);
  const toggleReminder = useDemoStore((state) => state.toggleReminder);
  const language = useDemoStore((state) => state.language);
  const [range, setRange] = useState("This week");
  const done = reminders.filter((item) => item.done).length;
  const bn = language === "bn";

  return (
    <>
      <PageHeading
        title={bn ? "সুপ্রভাত, সামিরা" : "Good morning, Samira"}
        subtitle={bn ? "আজকের ওষুধ, ভিজিট এবং প্রেসক্রিপশন এক নজরে।" : "Today’s medicines, visits, and prescriptions in one place."}
        action={<Button asChild variant="primary"><Link href="/patient/prescriptions"><Upload size={13} /> {bn ? "প্রেসক্রিপশন যোগ করুন" : "Add prescription"}</Link></Button>}
      />
      <section className="profile-banner">
        <span className="profile-avatar large">SR</span>
        <div>
          <b>Samira Rahman</b>
          <p>34 · Dhanmondi, Dhaka · {bn ? "কাল্পনিক প্রোফাইল" : "Fictional sample profile"}</p>
        </div>
        <StatusBadge tone="neutral">{bn ? "নমুনা রেকর্ড" : "Sample record"}</StatusBadge>
      </section>
      <StatGrid items={[
        { label: bn ? "সক্রিয় প্রেসক্রিপশন" : "Active prescriptions", value: "03", change: "+1", icon: <FileText size={15} />, tint: "mint-icon" },
        { label: bn ? "আজকের রিমাইন্ডার" : "Upcoming reminders", value: String(reminders.filter((item) => !item.done).length).padStart(2, "0"), change: bn ? "আজ" : "Today", icon: <BellRing size={15} />, tint: "peach-icon" },
        { label: bn ? "সম্পন্ন সময়সূচি" : "Completed schedules", value: `${Math.round((done / reminders.length) * 100)}%`, change: `${done}/${reminders.length}`, icon: <CheckCircle2 size={15} />, tint: "blue-icon" },
        { label: bn ? "আসন্ন অ্যাপয়েন্টমেন্ট" : "Upcoming appointments", value: "02", change: "18 Dec", icon: <CalendarDays size={15} />, tint: "purple-icon" },
      ]} />
      <div className="content-grid">
        <ChartCard title={bn ? "সাপ্তাহিক অ্যাডহেরেন্স" : "Weekly medication adherence"} subtitle={bn ? "নমুনা চার্ট" : "Sample chart · not a clinical score"} range={range} ranges={["This week", "Last week"]} onRange={setRange}>
          <div className="chart-legend"><span><i className="legend-dot" /> Taken</span><span><i className="legend-dot blue" /> Scheduled</span></div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={range === "This week" ? adherenceData : previousAdherenceData} barGap={5} margin={{ top: 16, right: 3, bottom: 0, left: -20 }}>
                <CartesianGrid stroke="#f0f3f1" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#86928b", fontSize: 12 }} />
                <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fill: "#8f9a94", fontSize: 12 }} />
                <Tooltip cursor={{ fill: "#f6f9f7" }} contentStyle={{ border: "1px solid #e8eeea", borderRadius: 8, fontSize: 13 }} />
                <Bar dataKey="taken" name="Taken" fill="#0F9D78" radius={[4, 4, 0, 0]} maxBarSize={16} />
                <Bar dataKey="scheduled" name="Scheduled" fill="#dcebe3" radius={[4, 4, 0, 0]} maxBarSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <Panel title={bn ? "আজকের ওষুধ" : "Today’s medication schedule"} subtitle={bn ? "স্থানীয় নমুনা অবস্থা" : "Local sample status"} action={<Link className="panel-link" href="/patient/medications">{bn ? "সব দেখুন" : "See schedule"} <ArrowRight size={12} /></Link>}>
          <div className="schedule-list">
            {reminders.map((item) => (
              <div className="schedule-item" key={item.id}>
                <span className="schedule-time">{item.time.replace(" AM", "").replace(" PM", "")}</span>
                <span className={`schedule-indicator${item.done ? "" : " amber"}`}>{item.done ? <Check size={12} /> : <Pill size={12} />}</span>
                <span className="schedule-copy"><b>{item.name}</b><small>{item.detail}</small></span>
                <button type="button" className={`schedule-action${item.done ? " done" : ""}`} onClick={() => { toggleReminder(item.id); toast.success(item.done ? "Moved back to pending." : "Reminder marked complete."); }}>{item.done ? "Taken" : "Mark taken"}</button>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="content-grid equal">
        <Panel title={bn ? "আসন্ন ভিজিট" : "Upcoming appointments"} subtitle="Fictional care visits">
          {appointments.slice(0, 2).map((item) => (
            <div className="appointment-row" key={item.id}>
              <span className="appointment-date"><b>{item.day}</b><small>{item.month}</small></span>
              <span className="appointment-copy"><b>{item.type}</b><small>{item.dateLabel} · {item.time}</small></span>
              <StatusBadge tone={item.dateLabel === "Today" ? "success" : "pending"}>{item.dateLabel}</StatusBadge>
            </div>
          ))}
        </Panel>
        <Panel title={bn ? "দ্রুত কাজ" : "Quick actions"} subtitle={bn ? "সংযুক্ত সেবা" : "Connected care tools"}>
          <div className="quick-links">
            <Link href="/patient/prescriptions"><span className="quick-link-icon mint-icon"><FileText size={15} /></span><span><b>{bn ? "প্রেসক্রিপশন দেখুন" : "Review a prescription"}</b><small>{bn ? "সিমুলেটেড স্ক্যানার" : "Simulated scanner"}</small></span><ArrowRight size={13} /></Link>
            <Link href="/patient/pharmacies"><span className="quick-link-icon blue-icon"><MapPin size={15} /></span><span><b>{bn ? "ফার্মেসি খুঁজুন" : "Find a pharmacy"}</b><small>{bn ? "নমুনা প্রাপ্যতা" : "Sample availability"}</small></span><ArrowRight size={13} /></Link>
            <Link href="/patient/assistant"><span className="quick-link-icon purple-icon"><MessageCircle size={15} /></span><span><b>{bn ? "স্বাস্থ্য সহায়ক" : "Health assistant"}</b><small>{bn ? "সাধারণ তথ্য" : "General information"}</small></span><ArrowRight size={13} /></Link>
          </div>
        </Panel>
      </div>
    </>
  );
}
