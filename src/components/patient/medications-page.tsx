"use client";

import { useState } from "react";
import { BellRing, Check, Clock3, Pill, X } from "lucide-react";
import { toast } from "sonner";
import { PageHeading, Panel } from "@/components/dashboard/widgets";
import { Button } from "@/components/ui/button";
import { StatGrid } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { weekDays } from "@/data/mock-medicines";
import { useDemoStore } from "@/store/use-demo-store";
import type { PatientMedicine } from "@/types/domain";

export function MedicationsPage() {
  const reminders = useDemoStore((state) => state.reminders);
  const toggleReminder = useDemoStore((state) => state.toggleReminder);
  const medicines = useDemoStore((state) => state.medicines);
  const settings = useDemoStore((state) => state.reminderSettings);
  const setReminderSetting = useDemoStore((state) => state.setReminderSetting);
  const [day, setDay] = useState(weekDays[0].key);
  const [selected, setSelected] = useState<PatientMedicine | null>(null);
  const today = day === "mon";
  const visible = today ? reminders : reminders.map((item) => ({ ...item, done: false }));

  return (
    <>
      <PageHeading title="Medication management" subtitle="Sample schedules only. This screen does not recommend doses." action={<Button type="button" onClick={() => toast.info("New medicines are added from the prescription review.")}>From prescription</Button>} />
      <StatGrid items={[
        { label: "Medicines", value: String(medicines.length).padStart(2, "0"), change: "Demo list", icon: <Pill size={15} />, tint: "mint-icon" },
        { label: "Today’s reminders", value: String(reminders.length).padStart(2, "0"), change: `${reminders.filter((item) => item.done).length} completed`, icon: <BellRing size={15} />, tint: "peach-icon" },
        { label: "Weekly adherence", value: "89%", change: "Sample chart", icon: <Check size={15} />, tint: "blue-icon" },
        { label: "Next refill", value: "8 days", change: "Metformin", icon: <Clock3 size={15} />, tint: "purple-icon" },
      ]} />
      <Panel title="Weekly calendar" subtitle="Select a day to preview its sample schedule">
        <div className="calendar-strip">
          {weekDays.map((item) => (
            <button type="button" key={item.key} className={`calendar-day${day === item.key ? " today" : ""}`} aria-pressed={day === item.key} onClick={() => setDay(item.key)}>
              {item.label}<b>{item.date}</b>
            </button>
          ))}
        </div>
      </Panel>
      <div className="content-grid equal">
        <Panel title={today ? "Today’s schedule" : "Sample day schedule"} subtitle={today ? "Mark a reminder complete" : "Other days are read-only samples"}>
          <div className="schedule-list">
            {visible.map((item) => (
              <div className="schedule-item" key={item.id}>
                <span className="schedule-time">{item.time}</span>
                <span className={`schedule-indicator${item.done ? "" : " amber"}`}>{item.done ? <Check size={12} /> : <Pill size={12} />}</span>
                <span className="schedule-copy"><b>{item.name}</b><small>{item.detail}</small></span>
                {today ? <button type="button" className={`schedule-action${item.done ? " done" : ""}`} onClick={() => { toggleReminder(item.id); toast.success(item.done ? "Reminder pending again." : "Reminder marked complete."); }}>{item.done ? "Completed" : "Mark taken"}</button> : <StatusBadge tone="neutral">Sample</StatusBadge>}
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Medication list" subtitle="Open a card for the demo detail drawer">
          <div className="medicine-list">
            {medicines.map((item) => (
              <button type="button" className="medicine-card medicine-button" key={item.id} onClick={() => setSelected(item)}>
                <span className="medicine-card-icon"><Pill size={15} /></span>
                <span className="medicine-card-copy"><b>{item.name} {item.strength}</b><small>{item.dosage} · {item.frequency}</small></span>
                <span className="medicine-card-time">{item.remaining}</span>
              </button>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title="Reminder settings" subtitle="Local preferences for this demo session">
        <div className="settings-grid">
          {([
            ["morning", "Morning reminder", "08:00 AM"],
            ["afternoon", "Afternoon reminder", "12:30 PM"],
            ["evening", "Evening reminder", "08:00 PM"],
            ["previewSound", "Preview chime", "Visual only"],
          ] as const).map(([key, label, hint]) => (
            <label className="setting-row" key={key}>
              <span><b>{label}</b><small>{hint}</small></span>
              <input type="checkbox" checked={settings[key]} onChange={(event) => { setReminderSetting(key, event.target.checked); toast.success("Reminder preference updated."); }} />
            </label>
          ))}
        </div>
        <div className="notice-banner"><BellRing size={13} /><span>Reminders are interface samples. Follow the instructions given by a healthcare professional.</span></div>
      </Panel>
      {selected ? (
        <div className="drawer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="medicine-drawer-title">
            <div className="modal-head">
              <div><h2 id="medicine-drawer-title">{selected.name}</h2><p>{selected.strength} · demonstration detail</p></div>
              <button className="icon-close" type="button" aria-label="Close medicine details" onClick={() => setSelected(null)}><X size={14} /></button>
            </div>
            <dl className="detail-list">
              <div><dt>Dosage</dt><dd>{selected.dosage}</dd></div>
              <div><dt>Frequency</dt><dd>{selected.frequency}</dd></div>
              <div><dt>Duration</dt><dd>{selected.duration}</dd></div>
              <div><dt>Instructions</dt><dd>{selected.instructions}</dd></div>
            </dl>
            <StatusBadge tone={selected.withFood ? "pending" : "neutral"}>{selected.withFood ? "Sample: with food" : "Sample: timing noted"}</StatusBadge>
            <div className="notice-banner warning">This drawer repeats the demo record. It is not dosing advice.</div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
