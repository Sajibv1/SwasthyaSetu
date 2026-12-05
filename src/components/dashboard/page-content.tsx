"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BellRing,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileImage,
  FileText,
  HeartPulse,
  MapPin,
  MessageCircle,
  Package,
  Pill,
  Plus,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Stethoscope,
  Store,
  Upload,
  UsersRound,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import {
  adherenceData,
  glucoseData,
  initialInventory,
  maternalVisits,
  monthlyGlucoseData,
  patients,
  pharmacies,
  previousAdherenceData,
  previousSalesData,
  salesData,
  type InventoryItem,
  type Role,
} from "@/data/demo-data";
import { appointments as patientAppointments } from "@/data/mock-appointments";
import { useDemoStore } from "@/store/use-demo-store";
import type { DemoOrder, PatientRecord } from "@/types/domain";
import type { LucideIcon } from "lucide-react";

type Props = { role: Role; section: string };
type Reminder = { name: string; detail: string; time: string; done: boolean };
type Medicine = { name: string; strength: string; dosage: string; frequency: string; duration: string; instructions: string };
type SamplePrescription = { date: string; medicine: Medicine };

const demoMedicine: Medicine = {
  name: "Metformin",
  strength: "500 mg",
  dosage: "1 tablet",
  frequency: "Twice daily",
  duration: "30 days",
  instructions: "After breakfast and dinner",
};

const samplePrescriptions: [SamplePrescription, ...SamplePrescription[]] = [
  { date: "12 May 2025", medicine: demoMedicine },
  {
    date: "29 Apr 2025",
    medicine: {
      name: "Vitamin D3",
      strength: "1000 IU",
      dosage: "1 tablet",
      frequency: "Once daily",
      duration: "14 days",
      instructions: "After breakfast",
    },
  },
  {
    date: "18 Apr 2025",
    medicine: {
      name: "Omeprazole",
      strength: "20 mg",
      dosage: "1 capsule",
      frequency: "Once daily",
      duration: "21 days",
      instructions: "Before breakfast",
    },
  },
  {
    date: "02 Apr 2025",
    medicine: {
      name: "Paracetamol",
      strength: "500 mg",
      dosage: "1 tablet",
      frequency: "As directed",
      duration: "As prescribed",
      instructions: "Follow clinician instructions",
    },
  },
];

const initialReminders: Reminder[] = [
  { name: "Vitamin D3", detail: "1 tablet · After breakfast", time: "08:00 AM", done: true },
  { name: "Metformin 500 mg", detail: "1 tablet · After lunch", time: "12:30 PM", done: false },
  { name: "Metformin 500 mg", detail: "1 tablet · After dinner", time: "08:00 PM", done: false },
];

const sectionTitles: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: "Good morning, Samira", subtitle: "Here’s your health at a glance. Take it one step at a time." },
  prescriptions: { title: "Prescription studio", subtitle: "Organize prescription details in a clear, reviewable format." },
  medications: { title: "My medications", subtitle: "Your routine, reminders, and medicine details in one place." },
  pharmacies: { title: "Find a pharmacy", subtitle: "Explore nearby pharmacy options with sample availability." },
  assistant: { title: "Your health companion", subtitle: "Ask general health questions in Bangla or English." },
  health: { title: "Health records", subtitle: "Keep an eye on your measurements and care history." },
  inventory: { title: "Inventory", subtitle: "A clearer view of your medicine stock and reorder needs." },
  orders: { title: "Orders", subtitle: "Manage requests and keep each order moving." },
  analytics: { title: "Demand insights", subtitle: "Explore sample trends to support day-to-day planning." },
  patients: { title: "Patient records", subtitle: "Manage patient details and upcoming consultations." },
  appointments: { title: "Appointments", subtitle: "Review and update your upcoming consultations." },
  maternal: { title: "Maternal care", subtitle: "Support community follow-ups with a clear visit overview." },
};

function PageHeading({ section, action, title, subtitle }: { section: string; action?: React.ReactNode; title?: string; subtitle?: string }) {
  const heading = sectionTitles[section] ?? sectionTitles.dashboard;
  return (
    <div className="page-heading">
      <div>
        <div className="page-eyebrow">SWASTHYASETU · CARE WORKSPACE</div>
        <h1>{title ?? heading.title}</h1>
        <p>{subtitle ?? heading.subtitle}</p>
      </div>
      {action && <div className="page-heading-actions">{action}</div>}
    </div>
  );
}

function StatCards({ items }: { items: { label: string; value: string; change: string; icon: React.ReactNode; tint: string; warning?: boolean }[] }) {
  return <div className="stat-grid">{items.map((item) => (
    <article className="stat-card" key={item.label}>
      <div className="stat-top"><span className="stat-label">{item.label}</span><span className={`stat-icon ${item.tint}`}>{item.icon}</span></div>
      <strong>{item.value}</strong>
      <div className="stat-foot"><span className={`stat-change${item.warning ? " warning" : ""}`}>{item.change}</span><span>vs. last week</span></div>
    </article>
  ))}</div>;
}

function Panel({ title, subtitle, action, children, className = "" }: { title: string; subtitle?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return <section className={`panel ${className}`}><div className="panel-header"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action}</div>{children}</section>;
}

function AdherencePanel() {
  const [period, setPeriod] = useState("This week");
  const chartData = period === "This week" ? adherenceData : previousAdherenceData;
  return (
    <Panel title="Medication adherence" subtitle={`Your routine · ${period.toLowerCase()}`} action={<select className="chart-filter" aria-label="Chart range" value={period} onChange={(event) => setPeriod(event.target.value)}><option>This week</option><option>Last week</option></select>}>
      <div className="chart-legend"><span><i className="legend-dot" /> Taken</span><span><i className="legend-dot blue" /> Scheduled</span></div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barGap={5} margin={{ top: 16, right: 4, bottom: 0, left: -14 }}>
            <CartesianGrid stroke="#f0f3f1" vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#86928b", fontSize: 12 }} />
            <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fill: "#8f9a94", fontSize: 12 }} />
            <Tooltip cursor={{ fill: "#f6f9f7" }} contentStyle={{ border: "1px solid #e8eeea", borderRadius: 8, fontSize: 13 }} />
            <Bar dataKey="taken" name="Taken" fill="#42b889" radius={[4, 4, 0, 0]} maxBarSize={16} />
            <Bar dataKey="scheduled" name="Scheduled" fill="#dcebe3" radius={[4, 4, 0, 0]} maxBarSize={16} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function TodaySchedule({ reminders, onToggle }: { reminders: Reminder[]; onToggle: (index: number) => void }) {
  return (
    <Panel title="Today’s routine" subtitle="Your medication schedule" action={<Link className="panel-link" href="/patient/medications">See schedule <ArrowRight size={12} /></Link>}>
      <div className="schedule-list routine-schedule-list">{reminders.map((item, index) => (
        <div className="schedule-item" key={`${item.name}-${item.time}`}>
          <span className="schedule-time">{item.time.replace(" AM", "").replace(" PM", "")}</span>
          <span className={`schedule-indicator${index === 1 ? " amber" : ""}`}>{item.done ? <Check size={12} /> : <Pill size={12} />}</span>
          <span className="schedule-copy"><b>{item.name}</b><small>{item.detail}</small></span>
          <button type="button" className={`schedule-action${item.done ? " done" : ""}`} onClick={() => onToggle(index)}>{item.done ? "Taken" : "Mark taken"}</button>
        </div>
      ))}</div>
    </Panel>
  );
}

function AppointmentsPanel() {
  const completedAppointments = useDemoStore((state) => state.completedAppointments);
  const appointments = patientAppointments.filter((item) => item.patientId === "samira");

  return (
    <Panel title="Appointments and visit history" subtitle="Visit status from your doctor">
      {appointments.map((item) => {
        const completed = completedAppointments.includes(item.patientId);
        return <div className="appointment-row" key={item.id}>
          <span className="appointment-date"><b>{item.day}</b><small>{item.month}</small></span>
          <span className="appointment-copy"><b>Dr. Ayesha Rahman</b><small>{item.type} · {item.time}</small></span>
          <span className={`status-badge${completed ? "" : " pending"}`}>{completed ? "Check-up complete" : item.dateLabel === "Today" ? "Confirmed" : "Upcoming"}</span>
        </div>;
      })}
    </Panel>
  );
}

function PatientDashboard({ reminders, onToggle }: { reminders: Reminder[]; onToggle: (index: number) => void }) {
  const completedAppointments = useDemoStore((state) => state.completedAppointments);
  const upcomingAppointments = patientAppointments.filter((item) => item.patientId === "samira" && !completedAppointments.includes(item.patientId));

  return <>
    <PageHeading section="dashboard" action={<Link className="ui-button primary" href="/patient/prescriptions"><Upload size={13} /> Add prescription</Link>} />
    <StatCards items={[
      { label: "Active prescriptions", value: "03", change: "+1", icon: <FileText size={15} />, tint: "mint-icon" },
      { label: "Reminders today", value: String(reminders.filter((item) => !item.done).length).padStart(2, "0"), change: "On track", icon: <BellRing size={15} />, tint: "peach-icon" },
      { label: "Routine completed", value: `${Math.round(reminders.filter((item) => item.done).length / reminders.length * 100)}%`, change: "+8%", icon: <CheckCircle2 size={15} />, tint: "blue-icon" },
      { label: "Upcoming visits", value: String(upcomingAppointments.length).padStart(2, "0"), change: upcomingAppointments.length ? `Next: ${upcomingAppointments[0].dateLabel}` : "Visit completed", icon: <CalendarDays size={15} />, tint: "purple-icon" },
    ]} />
    <div className="content-grid"><AdherencePanel /><TodaySchedule reminders={reminders} onToggle={onToggle} /></div>
    <div className="content-grid equal"><AppointmentsPanel /><Panel title="Quick access" subtitle="Your connected care tools"><div className="quick-links">
      <Link href="/patient/prescriptions"><span className="quick-link-icon mint-icon"><FileText size={15} /></span><span><b>Understand a prescription</b><small>Try the simulated scanner</small></span><ArrowRight size={13} /></Link>
      <Link href="/patient/pharmacies"><span className="quick-link-icon blue-icon"><MapPin size={15} /></span><span><b>Find a nearby pharmacy</b><small>Browse sample locations</small></span><ArrowRight size={13} /></Link>
      <Link href="/patient/assistant"><span className="quick-link-icon purple-icon"><MessageCircle size={15} /></span><span><b>Ask the health assistant</b><small>General information, in your language</small></span><ArrowRight size={13} /></Link>
    </div></Panel></div>
  </>;
}

function PrescriptionStudio() {
  const [status, setStatus] = useState<"empty" | "processing" | "ready" | "preview">("empty");
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [medicine, setMedicine] = useState<Medicine>(demoMedicine);
  const [selectedSample, setSelectedSample] = useState<SamplePrescription | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const sampleIndex = useRef(0);
  const processingTimer = useRef<number | null>(null);
  const imageReader = useRef<FileReader | null>(null);

  useEffect(() => () => {
    if (processingTimer.current !== null) window.clearTimeout(processingTimer.current);
    if (imageReader.current?.readyState === FileReader.LOADING) imageReader.current.abort();
  }, []);

  function processFile(file?: File) {
    if (file && !file.type.startsWith("image/") && file.type !== "application/pdf") {
      toast.error("Choose an image or PDF file to preview.");
      return;
    }

    setConfirmed(false);
    if (processingTimer.current !== null) {
      window.clearTimeout(processingTimer.current);
      processingTimer.current = null;
    }
    if (imageReader.current?.readyState === FileReader.LOADING) imageReader.current.abort();
    imageReader.current = null;

    if (file) {
      setSelectedSample(null);
      setFileName(file.name);
      setImage(null);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        imageReader.current = reader;
        reader.onload = () => {
          if (imageReader.current !== reader) return;
          imageReader.current = null;
          setImage(typeof reader.result === "string" ? reader.result : null);
        };
        reader.onerror = () => {
          if (imageReader.current !== reader) return;
          imageReader.current = null;
          toast.error("This file could not be previewed.");
        };
        reader.readAsDataURL(file);
      }
      setStatus("preview");
      return;
    }

    const sample = samplePrescriptions[sampleIndex.current];
    sampleIndex.current = (sampleIndex.current + 1) % samplePrescriptions.length;
    setSelectedSample(sample);
    setMedicine({ ...sample.medicine });
    setFileName("Sample prescription preview");
    setImage(null);
    setStatus("processing");
    processingTimer.current = window.setTimeout(() => {
      processingTimer.current = null;
      setStatus("ready");
    }, 1400);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) processFile(file);
    event.target.value = "";
  }

  return <>
    <PageHeading section="prescriptions" action={<Link className="ui-button" href="/patient/medications"><Pill size={13} /> My medications</Link>} />
    <div className="scanner-layout">
      <section className="upload-panel">
        <h2>Upload a prescription</h2><p>Choose an image or use our sample to explore the review flow.</p>
        {selectedSample ? (
          <div className="demo-document"><div className="demo-document-top"><span>SAMPLE PRESCRIPTION · PREVIEW</span><FileImage size={13} /></div><h3>Prescription preview</h3><p>Patient: Sample patient<br />Date: {selectedSample.date}</p><p className="demo-scribble">{medicine.name} {medicine.strength} — {medicine.dosage}, {medicine.frequency}<br />{medicine.instructions} · {medicine.duration}</p></div>
        ) : image ? <Image className="uploaded-preview" src={image} alt={`Preview of ${fileName}`} width={480} height={260} unoptimized /> : fileName ? (
          <div className="demo-document"><div className="demo-document-top"><span>{fileName}</span><FileImage size={13} /></div><h3>File selected</h3><p>Prescription details are not extracted.</p></div>
        ) : (
          <div className={`upload-zone${dragging ? " dragging" : ""}`} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(event) => { event.preventDefault(); setDragging(false); processFile(event.dataTransfer.files[0]); }}>
            <span className="upload-icon"><Upload size={18} /></span><strong>Drop your file here</strong><small>or choose from your device · JPG, PNG, PDF</small>
            <button type="button" className="ui-button" onClick={() => fileInput.current?.click()}><FileImage size={12} /> Browse files</button>
          </div>
        )}
        <input ref={fileInput} type="file" accept="image/*,application/pdf" hidden onChange={handleFileChange} />
        <button type="button" className="sample-button" onClick={() => processFile()}><Sparkles size={13} /> Try a sample prescription</button>
        <div className="prescription-note"><ShieldCheck size={13} /><span>Files stay local; images are previewed and prescription details are not interpreted or sent to a server.</span></div>
      </section>
      <section className="scan-result">
        <div className="scan-result-header"><div><h2>Review details</h2><p>Editable sample fields are available with the sample prescription.</p></div>{status === "ready" && <span className="scan-status"><BadgeCheck size={11} /> Sample preview</span>}</div>
        {status === "empty" && <div className="empty-state"><span className="upload-icon"><FileText size={18} /></span><b>Your review appears here</b><p>Try the sample prescription to see editable, clearly labeled sample details.</p></div>}
        {status === "processing" && <div className="processing-state"><span className="processing-spinner" /><b>Preparing prescription preview…</b><p>Showing how a review flow could look. No AI or prescription analysis is happening.</p></div>}
        {status === "preview" && <div className="empty-state"><span className="upload-icon"><FileText size={18} /></span><b>File preview only</b><p>Prescription details are not extracted. Try a sample prescription to explore the editable review interface.</p></div>}
        {status === "ready" && <><div className="medicine-fields">
          {([
            ["name", "Medicine name", "Metformin", false],
            ["strength", "Strength", "500 mg", false],
            ["dosage", "Dosage", "1 tablet", false],
            ["frequency", "Frequency", "Twice daily", true],
            ["duration", "Duration", "30 days", false],
            ["instructions", "Instructions", "After breakfast and dinner", true],
          ] as const).map(([field, label, placeholder, uncertain]) => (
            <div className={`field${field === "instructions" ? " full" : ""}`} key={field}>
              <label htmlFor={`medicine-${field}`}>{label}{uncertain && <span className="confidence-hint"><AlertCircle size={10} /> Verify</span>}</label>
              <input id={`medicine-${field}`} className={uncertain ? "needs-review" : ""} value={medicine[field]} placeholder={placeholder} onChange={(event) => setMedicine({ ...medicine, [field]: event.target.value })} />
            </div>
          ))}
        </div><div className="confirm-row"><small>Confidence is illustrative, not clinically validated.</small><button type="button" className="ui-button primary" onClick={() => { setConfirmed(true); toast.success("Sample medicine confirmed."); }}><Check size={13} /> Confirm details</button></div>{confirmed && <div className="notice-banner confirmation-banner"><CheckCircle2 size={13} /><span>Saved for this session. No health data is stored.</span></div>}</>}
      </section>
    </div>
    <Panel title="Recent prescriptions" subtitle="Fictional sample records" className="prescription-history">
      <div className="table-wrap"><table className="data-table"><thead><tr><th>Prescription</th><th>Provider</th><th>Date</th><th>Status</th><th /></tr></thead><tbody>
        <tr><td><span className="table-primary">Metformin · 30 days</span><span className="table-secondary">2 medicines</span></td><td>Dr. A. Rahman</td><td>12 May 2025</td><td><span className="status-badge">Reviewed</span></td><td><Link className="panel-link" href="/patient/medications">View</Link></td></tr>
        <tr><td><span className="table-primary">Vitamin D3 · 14 days</span><span className="table-secondary">1 medicine</span></td><td>Dr. S. Kabir</td><td>29 Apr 2025</td><td><span className="status-badge neutral">Sample record</span></td><td><Link className="panel-link" href="/patient/medications">View</Link></td></tr>
        <tr><td><span className="table-primary">Omeprazole 20 mg</span><span className="table-secondary">1 medicine</span></td><td>Dr. S. Kabir</td><td>18 Apr 2025</td><td><span className="status-badge neutral">Sample record</span></td><td><Link className="panel-link" href="/patient/medications">View</Link></td></tr>
        <tr><td><span className="table-primary">Paracetamol 500 mg</span><span className="table-secondary">1 medicine</span></td><td>Dr. N. Chowdhury</td><td>02 Apr 2025</td><td><span className="status-badge">Reviewed</span></td><td><Link className="panel-link" href="/patient/medications">View</Link></td></tr>
        <tr><td><span className="table-primary">Amlodipine 5 mg</span><span className="table-secondary">1 medicine</span></td><td>Dr. R. Hasan</td><td>18 Mar 2025</td><td><span className="status-badge neutral">Sample record</span></td><td><Link className="panel-link" href="/patient/medications">View</Link></td></tr>
        <tr><td><span className="table-primary">Cetirizine 10 mg</span><span className="table-secondary">1 medicine</span></td><td>Dr. F. Islam</td><td>05 Mar 2025</td><td><span className="status-badge">Reviewed</span></td><td><Link className="panel-link" href="/patient/medications">View</Link></td></tr>
      </tbody></table></div>
    </Panel>
  </>;
}

function Medications({ reminders, onToggle }: { reminders: Reminder[]; onToggle: (index: number) => void }) {
  const week = [["MON", "12"], ["TUE", "13"], ["WED", "14"], ["THU", "15"], ["FRI", "16"], ["SAT", "17"], ["SUN", "18"]];
  return <>
    <PageHeading section="medications" action={<button className="ui-button primary" type="button" onClick={() => toast.info("Add medication is simulated for this prototype.")}><Plus size={13} /> Add medication</button>} />
    <StatCards items={[
      { label: "Current medicines", value: "03", change: "2 prescriptions", icon: <Pill size={15} />, tint: "mint-icon" },
      { label: "Today’s reminders", value: String(reminders.length).padStart(2, "0"), change: `${reminders.filter((item) => item.done).length} completed`, icon: <BellRing size={15} />, tint: "peach-icon" },
      { label: "Weekly adherence", value: "89%", change: "+5%", icon: <Activity size={15} />, tint: "blue-icon" },
      { label: "Next refill", value: "8 days", change: "Metformin", icon: <Package size={15} />, tint: "purple-icon" },
    ]} />
    <Panel title="Your week" subtitle="A simple view of your upcoming routine">
      <div className="calendar-strip">{week.map(([day, date], index) => <div className={`calendar-day${index === 0 ? " today" : ""}`} key={day}>{day}<b>{date}</b></div>)}</div>
      <div className="notice-banner"><BellRing size={13} /><span>Reminder times are illustrative. Follow instructions from your healthcare professional.</span></div>
    </Panel>
    <div className="content-grid equal medication-panels"><Panel title="Today’s schedule" subtitle="Tap a reminder to mark it complete">
      <div className="schedule-list">{reminders.map((item, index) => <div className="schedule-item" key={`${item.name}-${item.time}`}><span className="schedule-time">{item.time}</span><span className={`schedule-indicator${index === 1 ? " amber" : ""}`}>{item.done ? <Check size={12} /> : <Pill size={12} />}</span><span className="schedule-copy"><b>{item.name}</b><small>{item.detail}</small></span><button type="button" className={`schedule-action${item.done ? " done" : ""}`} onClick={() => onToggle(index)}>{item.done ? "Completed" : "Mark taken"}</button></div>)}</div>
    </Panel><Panel title="My medicines" subtitle="Prescription details · sample information">
      <div className="medicine-list">{[["Metformin 500 mg", "1 tablet · Twice daily", "8 days remaining"], ["Vitamin D3 1000 IU", "1 tablet · Once daily", "12 days remaining"], ["Omeprazole 20 mg", "1 capsule · Once daily", "21 days remaining"]].map(([name, detail, remaining]) => <div className="medicine-card" key={name}><span className="medicine-card-icon"><Pill size={15} /></span><span className="medicine-card-copy"><b>{name}</b><small>{detail}</small></span><span className="medicine-card-time">{remaining}</span></div>)}</div>
    </Panel></div>
  </>;
}

function getPharmacyAvailability(pharmacy: (typeof pharmacies)[number]) {
  const inStockCount = pharmacy.stock.filter((item) => item.stock === "In stock").length;
  if (inStockCount === pharmacy.stock.length && inStockCount > 0) return "Sample stock available";
  if (inStockCount > 0 || pharmacy.stock.some((item) => item.stock === "Limited")) return "Limited sample stock";
  return "Out of stock";
}

function Pharmacies() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);
  const filters = ["All", "Open now", "Available", "Closest"];
  const filtered = pharmacies.filter((pharmacy) => {
    const availability = getPharmacyAvailability(pharmacy);
    const matchesText = `${pharmacy.name} ${pharmacy.area}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "All" || (filter === "Open now" && pharmacy.open) || (filter === "Available" && !availability.includes("Limited") && availability !== "Out of stock") || filter === "Closest";
    return matchesText && matchesFilter;
  }).sort((a, b) => filter === "Closest" ? parseFloat(a.distance) - parseFloat(b.distance) : 0);

  return <>
    <PageHeading section="pharmacies" action={<button className="ui-button" type="button" onClick={() => toast.info("Showing sample pharmacies around Dhanmondi, Dhaka.")}><MapPin size={13} /> Dhanmondi, Dhaka <ChevronDown size={11} /></button>} />
    <div className="notice-banner warning"><AlertCircle size={13} /><span>All pharmacy locations, hours, prices, and availability are fictional sample data—not live inventory.</span></div>
    <Panel title="Explore local pharmacies" subtitle="Search by pharmacy name or neighborhood">
      <label className="inline-search"><Search size={13} /><input aria-label="Search pharmacies" placeholder="Search pharmacy or area..." value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <div className="filter-row pharmacy-filters">{filters.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={`filter-chip${filter === item ? " selected" : ""}`}>{item}</button>)}</div>
      <div className="pharmacy-grid">{filtered.map((pharmacy) => <article className="pharmacy-card" key={pharmacy.name}>
        <div className="pharmacy-title"><span className={`pharmacy-logo ${pharmacy.tint}`}><Store size={16} /></span><span><h3>{pharmacy.name}</h3><p>{pharmacy.area}</p></span><span className={`status-badge${pharmacy.open ? "" : " pending"}`}>{pharmacy.open ? "Open" : "Closed"}</span></div>
        <div className="pharmacy-meta"><span><MapPin size={11} /> {pharmacy.distance}</span><span><Star size={11} /> {pharmacy.rating} sample</span></div>
        <div className="inventory-availability"><span>{getPharmacyAvailability(pharmacy)}</span><button type="button" className="ui-button" onClick={() => setSelected(pharmacy.name)}>View pharmacy</button></div>
      </article>)}</div>
      {!filtered.length && <div className="empty-state"><b>No sample pharmacies match</b><p>Try a different name or area.</p></div>}
    </Panel>
    {selected && <Modal title={selected} description="Fictional pharmacy listing · Sample information" onClose={() => setSelected(null)}>
      <div className="pharmacy-modal-info"><div className="notice-banner warning"><AlertCircle size={13} /><span>Availability is sample information and has not been verified.</span></div><div className="pharmacy-meta"><span><MapPin size={12} /> Dhanmondi, Dhaka</span><span><Clock3 size={12} /> Sample hours: 9 AM–10 PM</span></div><div className="field"><label htmlFor="medicine-search">Medicine to request</label><input id="medicine-search" placeholder="e.g. Metformin 500 mg" /></div></div>
      <div className="modal-actions"><button type="button" className="ui-button" onClick={() => setSelected(null)}>Cancel</button><button type="button" className="ui-button primary" onClick={() => { setSelected(null); toast.success("Sample request placed. No order was sent."); }}>Request medicine</button></div>
    </Modal>}
  </>;
}

type ChatMessage = { text: string; mine: boolean };
const suggestedTopics = ["What is a health check-up?", "Tips for staying hydrated", "Preparing for a doctor visit"];
const generalAnswers = [
  "Regular check-ups can help you discuss your health questions with a qualified professional. What to include depends on your age, health history, and clinician’s advice.",
  "Staying hydrated is important for general wellbeing. Individual needs vary, so ask a healthcare professional if you have a condition that affects fluids.",
  "You may find it useful to bring a list of questions, current medicines, and any relevant records to your appointment. Your clinician can guide you on next steps.",
];
const bengaliTopics = ["স্বাস্থ্য পরীক্ষা কী?", "পানি পান করার সাধারণ পরামর্শ", "ডাক্তারের কাছে যাওয়ার প্রস্তুতি"];
const bengaliAnswers = [
  "নিয়মিত স্বাস্থ্য পরীক্ষা আপনার স্বাস্থ্যবিষয়ক প্রশ্নগুলো যোগ্য চিকিৎসকের সঙ্গে আলোচনা করতে সহায়তা করতে পারে। আপনার বয়স ও স্বাস্থ্য-ইতিহাস অনুযায়ী চিকিৎসকের পরামর্শ নিন।",
  "সুস্থতার জন্য পর্যাপ্ত পানি পান করা জরুরি। ব্যক্তিভেদে পানির প্রয়োজন আলাদা হতে পারে—প্রয়োজনে স্বাস্থ্যকর্মীর পরামর্শ নিন।",
  "অ্যাপয়েন্টমেন্টে প্রশ্নের তালিকা, চলতি ওষুধের তথ্য এবং প্রাসঙ্গিক নথি সঙ্গে রাখতে পারেন। পরবর্তী পদক্ষেপ সম্পর্কে চিকিৎসক আপনাকে নির্দেশনা দেবেন।",
];

function Assistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([{ text: "Hello! I can share general health information from a fixed set of responses. What would you like to explore?", mine: false }]);
  const [input, setInput] = useState("");
  const [bangla, setBangla] = useState(false);
  const topics = bangla ? bengaliTopics : suggestedTopics;

  function sendMessage(text: string) {
    const normalized = text.trim();
    if (!normalized) return;
    const answerIndex = messages.length % generalAnswers.length;
    const answers = bangla ? bengaliAnswers : generalAnswers;
    setMessages((current) => [...current, { text: normalized, mine: true }, { text: answers[answerIndex], mine: false }]);
    setInput("");
  }

  return <>
    <PageHeading section="assistant" title={bangla ? "আপনার স্বাস্থ্যসঙ্গী" : undefined} subtitle={bangla ? "বাংলা বা ইংরেজিতে সাধারণ স্বাস্থ্যতথ্য জানুন।" : undefined} action={<button type="button" className="ui-button" onClick={() => { setBangla(!bangla); toast.success(`Sample language: ${bangla ? "English" : "বাংলা"}`); }}>{bangla ? "বাংলা" : "English"} <ChevronDown size={11} /></button>} />
    <div className="chat-layout">
      <section className="panel chat-panel">
        <div className="chat-heading"><span className="assistant-avatar"><Sparkles size={16} /></span><span><b>{bangla ? "স্বাস্থ্য সহায়ক" : "SwasthyaSetu Health Assistant"}</b><small>{bangla ? "সাধারণ তথ্য · পূর্বনির্ধারিত নমুনা উত্তর" : "General information · Predefined sample responses"}</small></span><span className="status-badge"><span className="online-dot" /> Sample</span></div>
        <div className="chat-messages">{messages.map((message, index) => <div className={`message${message.mine ? " user" : ""}`} key={`${index}-${message.text}`}>{message.text}<small>{message.mine ? "You · just now" : "Health assistant · sample"}</small></div>)}</div>
        <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); sendMessage(input); }}><input aria-label="Ask the health assistant" placeholder={bangla ? "সাধারণ স্বাস্থ্যবিষয়ক প্রশ্ন লিখুন..." : "Ask a general health question..."} value={input} onChange={(event) => setInput(event.target.value)} /><button className="chat-send" aria-label={bangla ? "বার্তা পাঠান" : "Send message"} type="submit"><Send size={14} /></button></form>
      </section>
      <div className="chat-side"><Panel title={bangla ? "একটি বিষয় বেছে নিন" : "Try a topic"} subtitle={bangla ? "পূর্বনির্ধারিত নমুনা প্রশ্ন" : "Prewritten sample prompts"}><div className="topic-list">{topics.map((topic) => <button key={topic} className="topic-button" type="button" onClick={() => sendMessage(topic)}>{topic} <ArrowRight size={11} /></button>)}</div></Panel><div className="disclaimer"><b>{bangla ? "গুরুত্বপূর্ণ" : "Important"}</b><br />{bangla ? "এই সহায়ক সাধারণ স্বাস্থ্যতথ্য দেয়, রোগ নির্ণয় নয়। জরুরি উপসর্গ থাকলে দ্রুত স্বাস্থ্যসেবা নিন।" : "This assistant provides general health information, not medical diagnosis. For urgent symptoms, seek professional medical care."}</div></div>
    </div>
  </>;
}

function HealthRecords() {
  const [period, setPeriod] = useState("Last 7 days");
  const chartData = period === "Last 7 days" ? glucoseData : monthlyGlucoseData;
  return <>
    <PageHeading section="health" action={<button className="ui-button" type="button" onClick={() => toast.info("Health record export is not available yet.")}><FileText size={13} /> Export records</button>} />
    <div className="notice-banner"><ShieldCheck size={13} /><span>These fictional measurements are educational sample data only, not medical advice or a diagnosis.</span></div>
    <div className="stat-grid health-stats">
      <div className="health-metric"><small>Blood glucose · sample</small><strong>6.0 <small>mmol/L</small></strong><span>Latest sample entry · 12 May</span></div>
      <div className="health-metric"><small>Blood pressure · sample</small><strong>120/80 <small>mmHg</small></strong><span>Latest sample entry · 10 May</span></div>
      <div className="health-metric"><small>Weight · sample</small><strong>64.2 <small>kg</small></strong><span>Latest sample entry · 08 May</span></div>
      <div className="health-metric"><small>Check-ins this month</small><strong>08</strong><span>Across 3 sample measures</span></div>
    </div>
    <Panel title="Blood glucose history" subtitle={`Fictional sample values · mmol/L · ${period.toLowerCase()}`} action={<select className="chart-filter" aria-label="Health chart range" value={period} onChange={(event) => setPeriod(event.target.value)}><option>Last 7 days</option><option>Last month</option></select>}>
      <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 12, right: 8, bottom: 0, left: -14 }}><defs><linearGradient id="glucoseFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#52b98c" stopOpacity={0.22} /><stop offset="95%" stopColor="#52b98c" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#f0f3f1" vertical={false} /><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#86928b", fontSize: 12 }} /><YAxis domain={[4, 8]} tickLine={false} axisLine={false} tick={{ fill: "#8f9a94", fontSize: 12 }} /><Tooltip contentStyle={{ border: "1px solid #e8eeea", borderRadius: 8, fontSize: 13 }} /><Area type="monotone" dataKey="value" stroke="#35a87c" strokeWidth={2} fill="url(#glucoseFill)" activeDot={{ r: 4 }} /></AreaChart></ResponsiveContainer></div>
    </Panel>
    <div className="content-grid equal"><Panel title="Health record timeline" subtitle="Your fictional sample activity">
      <div className="schedule-list"><div className="schedule-item"><span className="schedule-indicator"><Activity size={12} /></span><span className="schedule-copy"><b>Glucose logged · 6.0 mmol/L</b><small>12 May 2025 · Self-recorded sample</small></span></div><div className="schedule-item"><span className="schedule-indicator"><Stethoscope size={12} /></span><span className="schedule-copy"><b>Routine check-up</b><small>08 May 2025 · Sample clinician record</small></span></div></div>
    </Panel><Panel title="Meal & wellness notes" subtitle="Simple personal journaling"><div className="field"><label htmlFor="meal-note">Add a sample note</label><textarea id="meal-note" rows={3} placeholder="Write a note for your personal sample log..." /></div><button className="ui-button primary notes-button" type="button" onClick={() => toast.success("Sample note added to this session.")}>Save note</button></Panel></div>
  </>;
}

function Inventory({ inventory, setInventory }: { inventory: InventoryItem[]; setInventory: (items: InventoryItem[]) => void }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All items");
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState<InventoryItem | null>(null);
  const [newName, setNewName] = useState("");
  const [newStock, setNewStock] = useState("24");
  const categories = ["All items", "Low stock", "Pain relief", "Diabetes care"];
  const filtered = inventory.filter((item) => {
    const matchesText = `${item.name} ${item.category}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "All items" || (filter === "Low stock" && item.stock <= item.reorder) || item.category === filter;
    return matchesText && matchesFilter;
  });

  function saveMedicine(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newName.trim() || !Number.isFinite(Number(newStock)) || Number(newStock) < 0) {
      toast.error("Enter a medicine name and valid stock quantity.");
      return;
    }
    setInventory([...inventory, { id: `new-${Date.now()}`, name: newName.trim(), generic: newName.trim(), category: "Other", stock: Number(newStock), reorder: 20, price: 5, expiry: "Not set", expiresSoon: false }]);
    setNewName("");
    setNewStock("24");
    setShowAdd(false);
    toast.success("Sample inventory item added.");
  }

  return <>
    <PageHeading section="inventory" action={<button className="ui-button primary" type="button" onClick={() => setShowAdd(true)}><Plus size={13} /> Add medicine</button>} />
    <StatCards items={[
      { label: "Inventory items", value: String(inventory.length + 127), change: "+4 this week", icon: <Package size={15} />, tint: "mint-icon" },
      { label: "Low-stock items", value: String(inventory.filter((item) => item.stock <= item.reorder).length + 3), change: "Needs review", icon: <AlertCircle size={15} />, tint: "peach-icon", warning: true },
      { label: "Expiring soon", value: "06", change: "Next 60 days", icon: <Clock3 size={15} />, tint: "blue-icon" },
      { label: "Stock value", value: "৳ 84.2k", change: "+6.2%", icon: <ShoppingBag size={15} />, tint: "purple-icon" },
    ]} />
    <Panel title="Medicine stock" subtitle="Manage your fictional sample inventory" action={<button className="ui-button" type="button" onClick={() => toast.info("Stock report uses sample data only.")}><FileText size={12} /> Export</button>}>
      <div className="filter-row"><label className="inline-search"><Search size={13} /><input aria-label="Search inventory" placeholder="Search medicine..." value={query} onChange={(event) => setQuery(event.target.value)} /></label>{categories.map((category) => <button key={category} className={`filter-chip${filter === category ? " selected" : ""}`} type="button" onClick={() => setFilter(category)}>{category}</button>)}</div>
      <div className="table-wrap"><table className="data-table"><thead><tr><th>Medicine</th><th>Category</th><th>Stock</th><th>Unit price</th><th>Expiry</th><th>Status</th><th>Action</th></tr></thead><tbody>
        {filtered.map((item) => <tr key={item.name}><td><span className="table-primary">{item.name}</span></td><td>{item.category}</td><td>{item.stock} units</td><td>৳ {item.price.toFixed(2)}</td><td>{item.expiry}</td><td><span className={`status-badge${item.stock <= item.reorder ? " pending" : ""}`}>{item.stock <= item.reorder ? "Low stock" : "In stock"}</span></td><td><button className="table-action-link" type="button" onClick={() => { setEditing(item); setNewStock(String(item.stock)); }}>Adjust</button></td></tr>)}
      </tbody></table></div>
      {!filtered.length && <div className="empty-state"><b>No medicines found</b><p>Try a different search or category.</p></div>}
    </Panel>
    {showAdd && <Modal title="Add medicine" description="Create a fictional inventory entry for this session." onClose={() => setShowAdd(false)}><form className="modal-form" onSubmit={saveMedicine}><div className="field"><label htmlFor="new-med-name">Medicine name</label><input id="new-med-name" value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="e.g. Vitamin C 500 mg" required /></div><div className="field"><label htmlFor="new-med-stock">Stock quantity</label><input id="new-med-stock" type="number" min="0" value={newStock} onChange={(event) => setNewStock(event.target.value)} required /></div><div className="modal-actions"><button className="ui-button" type="button" onClick={() => setShowAdd(false)}>Cancel</button><button className="ui-button primary" type="submit">Add to sample inventory</button></div></form></Modal>}
    {editing && <Modal title={`Adjust ${editing.name}`} description="Update this sample stock quantity." onClose={() => setEditing(null)}><form className="modal-form" onSubmit={(event) => { event.preventDefault(); const amount = Number(newStock); if (!Number.isFinite(amount) || amount < 0) { toast.error("Enter a valid stock quantity."); return; } setInventory(inventory.map((item) => item.name === editing.name ? { ...item, stock: amount } : item)); setEditing(null); toast.success("Sample stock updated."); }}><div className="field"><label htmlFor="adjust-stock">Stock quantity</label><input id="adjust-stock" type="number" min="0" value={newStock} onChange={(event) => setNewStock(event.target.value)} /></div><div className="modal-actions"><button className="ui-button" type="button" onClick={() => setEditing(null)}>Cancel</button><button className="ui-button primary" type="submit">Save quantity</button></div></form></Modal>}
  </>;
}

function PharmacyDashboard({ inventory }: { inventory: InventoryItem[] }) {
  return <>
    <PageHeading section="dashboard" title="Good morning, Green Cross" subtitle="Here’s your pharmacy workspace at a glance." action={<Link className="ui-button primary" href="/pharmacy/inventory"><Plus size={13} /> Manage inventory</Link>} />
    <StatCards items={[
      { label: "Orders today", value: "24", change: "+12%", icon: <ShoppingBag size={15} />, tint: "mint-icon" },
      { label: "Inventory items", value: String(inventory.length + 127), change: "+4 this week", icon: <Package size={15} />, tint: "blue-icon" },
      { label: "Low stock", value: String(inventory.filter((item) => item.stock <= item.reorder).length + 3), change: "Review items", icon: <AlertCircle size={15} />, tint: "peach-icon", warning: true },
      { label: "Sample sales", value: "৳ 18,420", change: "+8.4%", icon: <ArrowUpRight size={15} />, tint: "purple-icon" },
    ]} />
    <div className="content-grid"><SalesChart /><Panel title="Inventory to review" subtitle="Sample reorder thresholds" action={<Link href="/pharmacy/inventory" className="panel-link">View inventory <ArrowRight size={12} /></Link>}>
      <div className="schedule-list">{inventory.filter((item) => item.stock <= item.reorder).slice(0, 3).map((item) => <div className="schedule-item" key={item.name}><span className="schedule-indicator amber"><Package size={12} /></span><span className="schedule-copy"><b>{item.name}</b><small>{item.stock} in stock · {item.reorder} reorder threshold</small></span><span className="status-badge pending">Low</span></div>)}</div>
    </Panel></div>
    <Panel title="Recent sample orders" subtitle="Fictional requests · no real customer data" action={<Link href="/pharmacy/orders" className="panel-link">Manage orders <ArrowRight size={12} /></Link>}><OrderTable compact /></Panel>
  </>;
}

function SalesChart() {
  const [period, setPeriod] = useState("This week");
  const chartData = period === "This week" ? salesData : previousSalesData;
  return <Panel title="Sales overview" subtitle={`Fictional daily sales · BDT · ${period.toLowerCase()}`} action={<select className="chart-filter" aria-label="Sales range" value={period} onChange={(event) => setPeriod(event.target.value)}><option>This week</option><option>Last week</option></select>}>
    <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 12, right: 6, bottom: 0, left: -10 }}><defs><linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4bb98a" stopOpacity={0.2} /><stop offset="95%" stopColor="#4bb98a" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#f0f3f1" vertical={false} /><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#86928b", fontSize: 12 }} /><YAxis tickLine={false} axisLine={false} tick={{ fill: "#8f9a94", fontSize: 12 }} /><Tooltip contentStyle={{ border: "1px solid #e8eeea", borderRadius: 8, fontSize: 13 }} /><Area type="monotone" dataKey="sales" stroke="#35a87c" strokeWidth={2} fill="url(#salesFill)" /></AreaChart></ResponsiveContainer></div>
  </Panel>;
}

function OrderTable({ compact = false }: { compact?: boolean }) {
  const orders = useDemoStore((state) => state.orders);
  const advanceOrder = useDemoStore((state) => state.advanceOrder);

  return <div className="table-wrap"><table className="data-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th></tr></thead><tbody>{orders.slice(0, compact ? 3 : undefined).map((order) => <tr key={order.id}><td><span className="table-primary">{order.id}</span></td><td>{order.customer}</td><td>{order.items}</td><td>{order.total}</td><td><span className={`status-badge${order.status === "New" ? " pending" : ""}`}>{order.status}</span></td><td><button type="button" className="table-action-link" onClick={() => { advanceOrder(order.id); toast.success("Sample order status updated."); }}>{order.status === "Completed" ? "View" : "Update"}</button></td></tr>)}</tbody></table></div>;
}

const inboxOrderRows: DemoOrder[] = [
  { id: "ORD-2049", customer: "Aminul Islam", items: "Amoxicillin 500 mg", total: "৳ 280", status: "New" },
];

function PharmacyOrders() {
  const orders = useDemoStore((state) => state.orders);
  const addOrder = useDemoStore((state) => state.addOrder);
  const [inboxOpen, setInboxOpen] = useState(false);
  const availableInboxOrders = inboxOrderRows.filter((inboxOrder) => !orders.some((order) => order.id === inboxOrder.id));

  return <><PageHeading section="orders" action={<button className="ui-button" type="button" onClick={() => setInboxOpen(true)}><ShoppingBag size={13} /> Sample order inbox</button>} /><StatCards items={[
    { label: "New requests", value: "04", change: "+2 today", icon: <BellRing size={15} />, tint: "peach-icon" },
    { label: "Preparing", value: "06", change: "In progress", icon: <Package size={15} />, tint: "blue-icon" },
    { label: "Ready for pickup", value: "03", change: "Awaiting pickup", icon: <CheckCircle2 size={15} />, tint: "mint-icon" },
    { label: "Completed today", value: "11", change: "+8%", icon: <ShoppingBag size={15} />, tint: "purple-icon" },
  ]} /><Panel title="Order requests" subtitle="Fictional orders · status changes are local to this session"><OrderTable /></Panel><div className="notice-banner"><ShieldCheck size={13} /><span>Use Update to move orders through their fulfillment stages.</span></div>
    {inboxOpen && <Modal title="Sample order inbox" description="Review incoming sample requests and add them to order requests." onClose={() => setInboxOpen(false)}>
      {availableInboxOrders.length ? <div className="table-wrap"><table className="data-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Action</th></tr></thead><tbody>
        {availableInboxOrders.map((order) => <tr key={order.id}>
          <td><span className="table-primary">{order.id}</span></td>
          <td>{order.customer}</td>
          <td>{order.items}</td>
          <td>{order.total}</td>
          <td><button className="table-action-link" type="button" onClick={() => {
            addOrder(order);
            toast.success("Sample request added to order requests.");
          }}>Add to orders</button></td>
        </tr>)}
      </tbody></table></div> : <div className="empty-state"><b>No new sample requests</b><p>All inbox requests have been added to order requests.</p></div>}
      <div className="modal-actions"><button className="ui-button primary" type="button" onClick={() => setInboxOpen(false)}>Close inbox</button></div>
    </Modal>}
  </>;
}

function PharmacyAnalytics() {
  return <>
    <PageHeading section="analytics" />
    <div className="content-grid">
      <SalesChart />
      <Panel title="Sample order volume" subtitle="Fictional orders per day">
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData} margin={{ top: 12, right: 6, bottom: 0, left: -14 }}>
              <CartesianGrid stroke="#f0f3f1" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#86928b", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#8f9a94", fontSize: 12 }} />
              <Tooltip contentStyle={{ border: "1px solid #e8eeea", borderRadius: 8, fontSize: 13 }} />
              <Bar dataKey="orders" name="Orders" fill="#80b5d4" radius={[4, 4, 0, 0]} maxBarSize={25} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
    <Panel title="Sample demand snapshot" subtitle="Relative search interest · illustration">
      <div className="demand-list">{[["Pain relief", "High", "78%"], ["Diabetes care", "Steady", "62%"], ["Allergy care", "Growing", "48%"], ["Digestive health", "Steady", "41%"]].map(([name, status, value]) => <div className="demand-row" key={name}><span><b>{name}</b><small>{status} sample interest</small></span><div className="demand-bar"><i style={{ width: value }} /></div><strong>{value}</strong></div>)}</div>
    </Panel>
  </>;
}

function DoctorDashboard() {
  return <><PageHeading section="dashboard" title="Good morning, Dr. Rahman" subtitle="Your consultations and patient follow-ups, in one place." action={<Link href="/doctor/appointments" className="ui-button primary"><CalendarDays size={13} /> Manage appointments</Link>} /><StatCards items={[
    { label: "Appointments today", value: "08", change: "3 remaining", icon: <CalendarDays size={15} />, tint: "mint-icon" },
    { label: "Sample patient records", value: "124", change: "+6 this month", icon: <UsersRound size={15} />, tint: "blue-icon" },
    { label: "Pending follow-ups", value: "05", change: "Review schedule", icon: <BellRing size={15} />, tint: "peach-icon" },
    { label: "Consultations", value: "06", change: "Today", icon: <Stethoscope size={15} />, tint: "purple-icon" },
  ]} /><div className="content-grid"><Panel title="Today’s consultations" subtitle="Fictional sample appointments" action={<Link href="/doctor/appointments" className="panel-link">Full schedule <ArrowRight size={12} /></Link>}><div className="schedule-list">{patients.slice(0, 3).map((patient, index) => <div className="schedule-item" key={patient.name}><span className="schedule-time">{["10:30", "11:15", "12:00"][index]}</span><span className="profile-avatar patient-avatar">{patient.initials}</span><span className="schedule-copy"><b>{patient.name}</b><small>{patient.condition} · {patient.age}</small></span><Link className="table-action-link" href="/doctor/patients">Open</Link></div>)}</div></Panel><Panel title="Practice snapshot" subtitle="Sample workload"><div className="doctor-snapshot"><div><b>92%</b><span>Appointment attendance</span></div><div><b>14 min</b><span>Average consultation</span></div><div><b>04</b><span>Records for follow-up</span></div></div><div className="notice-banner"><ShieldCheck size={13} /><span>All patient records in this view are fictional sample data.</span></div></Panel></div><Panel title="Recent patient records" subtitle="Consent-aware, fictional sample entries"><PatientTable /></Panel></>;
}

function PatientTable() {
  const [selected, setSelected] = useState<(typeof patients)[number] | null>(null);
  const [creatingPrescription, setCreatingPrescription] = useState(false);
  return <>
    <div className="table-wrap"><table className="data-table"><thead><tr><th>Patient</th><th>Age</th><th>Care context</th><th>Next visit</th><th>Consent</th><th>Action</th></tr></thead><tbody>{patients.map((patient) => <tr key={patient.name}><td><span className="table-primary">{patient.name}</span><span className="table-secondary">Fictional sample record</span></td><td>{patient.age}</td><td>{patient.condition}</td><td>{patient.visit}</td><td><span className="status-badge">Sample consent</span></td><td><button className="table-action-link" type="button" onClick={() => { setSelected(patient); setCreatingPrescription(false); }}>View record</button></td></tr>)}</tbody></table></div>
    {selected && <Modal title={creatingPrescription ? "Create a sample prescription" : selected.name} description={creatingPrescription ? `Fictional record for ${selected.name} · do not use as medical advice` : "Fictional patient record · sample consent indicator"} onClose={() => { setSelected(null); setCreatingPrescription(false); }}>
      {!creatingPrescription ? <>
        <div className="patient-detail"><div className="notice-banner"><ShieldCheck size={13} /><span>Consent indicator: sample consent active for this fictional record.</span></div><div><b>Care context</b><span>{selected.condition}</span></div><div><b>Next consultation</b><span>{selected.visit}</span></div><div><b>Recent visit note</b><span>Routine follow-up; patient questions to review. Sample only.</span></div></div>
        <div className="modal-actions"><button className="ui-button" type="button" onClick={() => setCreatingPrescription(true)}><Plus size={12} /> Create prescription</button><button className="ui-button primary" type="button" onClick={() => setSelected(null)}>Close record</button></div>
      </> : <form className="modal-form" onSubmit={(event) => { event.preventDefault(); toast.success("Sample prescription created for this session."); setSelected(null); setCreatingPrescription(false); }}>
        <div className="notice-banner warning"><AlertCircle size={13} /><span>This is a user-interface preview. No real prescription is created or sent.</span></div>
        <div className="field"><label htmlFor="prescription-medicine">Medicine name</label><input id="prescription-medicine" placeholder="Enter sample medicine" required /></div>
        <div className="field"><label htmlFor="prescription-strength">Strength</label><input id="prescription-strength" placeholder="Enter sample strength" required /></div>
        <div className="field"><label htmlFor="prescription-instructions">Clinician instructions</label><textarea id="prescription-instructions" rows={3} placeholder="Enter instructions for this fictional example" required /></div>
        <div className="modal-actions"><button className="ui-button" type="button" onClick={() => setCreatingPrescription(false)}>Back to record</button><button className="ui-button primary" type="submit">Save sample prescription</button></div>
      </form>}
    </Modal>}
  </>;
}

type PatientRecordDraft = Omit<PatientRecord, "id" | "nextVisit" | "status"> & {
  visitDate: string;
  visitTime: string;
};

function formatPatientAge(age: string) {
  return age === "Not recorded" || age.endsWith(" years") ? age : `${age} years`;
}

function createPatientRecordDraft(): PatientRecordDraft {
  return {
    name: "",
    age: "",
    condition: "",
    visitDate: "",
    visitTime: "",
    consentStatus: "Not recorded",
    notes: "",
  };
}

function DoctorPatients() {
  const records = useDemoStore((state) => state.patientRecords);
  const addPatientRecord = useDemoStore((state) => state.addPatientRecord);
  const [draft, setDraft] = useState<PatientRecordDraft>(createPatientRecordDraft);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<PatientRecord | null>(null);

  function addPatient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const visitDate = draft.visitDate
      ? new Date(`${draft.visitDate}T12:00:00`).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
      : "";
    const record = {
      id: crypto.randomUUID(),
      name: draft.name.trim(),
      age: draft.age,
      condition: draft.condition.trim(),
      nextVisit: [visitDate, draft.visitTime].filter(Boolean).join(" · ") || "Not scheduled",
      consentStatus: draft.consentStatus,
      notes: draft.notes.trim(),
    };

    addPatientRecord(record);
    setShowAdd(false);
    setDraft(createPatientRecordDraft());
    toast.success("Patient record added.");
  }

  return <>
    <PageHeading section="patients" action={<button className="ui-button primary" type="button" onClick={() => { setDraft(createPatientRecordDraft()); setShowAdd(true); }}><Plus size={13} /> Add patient</button>} />
    <Panel title="Patient records">
      {records.length ? <div className="table-wrap"><table className="data-table"><thead><tr><th>Patient</th><th>Age</th><th>Care context</th><th>Visit / next visit</th><th>Consent</th><th>Visit status</th><th>Action</th></tr></thead><tbody>
        {records.map((record) => <tr key={record.id}>
          <td><span className="table-primary">{record.name}</span></td>
          <td>{formatPatientAge(record.age)}</td>
          <td>{record.condition}</td>
          <td>{record.nextVisit}</td>
          <td><span className={`status-badge${record.consentStatus === "Confirmed" ? "" : " neutral"}`}>{record.consentStatus}</span></td>
          <td><span className={`status-badge${record.status === "Completed" ? "" : " neutral"}`}>{record.status ?? "On file"}</span></td>
          <td><button className="table-action-link" type="button" onClick={() => setSelectedRecord(record)}>View record</button></td>
        </tr>)}
      </tbody></table></div> : <div className="empty-state"><b>No patient records yet</b><p>Add a patient to get started.</p></div>}
    </Panel>
    {showAdd && <Modal title="Add patient record" description="This entry stays in the current browser session. It is not saved to a clinic system." onClose={() => setShowAdd(false)}>
      <form className="modal-form" onSubmit={addPatient}>
        <div className="field"><label htmlFor="patient-record-name">Patient name</label><input id="patient-record-name" value={draft.name} onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))} autoComplete="off" maxLength={120} required /></div>
        <div className="field"><label htmlFor="patient-record-age">Age</label><input id="patient-record-age" type="number" min="0" max="130" value={draft.age} onChange={(event) => setDraft((current) => ({ ...current, age: event.target.value }))} required /></div>
        <div className="field"><label htmlFor="patient-record-condition">Care context</label><input id="patient-record-condition" value={draft.condition} onChange={(event) => setDraft((current) => ({ ...current, condition: event.target.value }))} maxLength={200} required /></div>
        <div className="field"><label htmlFor="patient-record-visit-date">Next visit date</label><input id="patient-record-visit-date" type="date" value={draft.visitDate} onChange={(event) => setDraft((current) => ({ ...current, visitDate: event.target.value }))} /></div>
        <div className="field"><label htmlFor="patient-record-visit-time">Next visit time</label><input id="patient-record-visit-time" type="time" value={draft.visitTime} onChange={(event) => setDraft((current) => ({ ...current, visitTime: event.target.value }))} /></div>
        <div className="field"><label htmlFor="patient-record-consent">Consent status</label><select id="patient-record-consent" value={draft.consentStatus} onChange={(event) => {
          const consentStatus = event.target.value;
          if (consentStatus === "Confirmed" || consentStatus === "Pending" || consentStatus === "Not recorded") {
            setDraft((current) => ({ ...current, consentStatus }));
          }
        }}><option>Not recorded</option><option>Pending</option><option>Confirmed</option></select></div>
        <div className="field full"><label htmlFor="patient-record-notes">Visit note (optional)</label><textarea id="patient-record-notes" rows={3} value={draft.notes} onChange={(event) => setDraft((current) => ({ ...current, notes: event.target.value }))} maxLength={1000} /></div>
        <div className="modal-actions"><button className="ui-button" type="button" onClick={() => setShowAdd(false)}>Cancel</button><button className="ui-button primary" type="submit">Add patient</button></div>
      </form>
    </Modal>}
    {selectedRecord && <Modal title={selectedRecord.name} description={`Patient record · ${formatPatientAge(selectedRecord.age)}`} onClose={() => setSelectedRecord(null)}>
      <div className="patient-detail"><div><b>Care context</b><span>{selectedRecord.condition}</span></div><div><b>Visit / next visit</b><span>{selectedRecord.nextVisit}</span></div><div><b>Consent status</b><span>{selectedRecord.consentStatus}</span></div><div><b>Visit status</b><span>{selectedRecord.status ?? "On file"}</span></div><div><b>Visit note</b><span>{selectedRecord.notes || "No note recorded."}</span></div></div>
      <div className="modal-actions"><button className="ui-button primary" type="button" onClick={() => setSelectedRecord(null)}>Close record</button></div>
    </Modal>}
  </>;
}

const doctorWeek = [
  { day: "MON", date: "12", key: "mon-12" },
  { day: "TUE", date: "13", key: "tue-13" },
  { day: "WED", date: "14", key: "wed-14" },
  { day: "THU", date: "15", key: "thu-15" },
  { day: "FRI", date: "16", key: "fri-16" },
  { day: "SAT", date: "17", key: "sat-17" },
  { day: "SUN", date: "18", key: "sun-18" },
] as const;

const initialAppointmentTimes: Record<string, string> = {
  samira: "10:30",
  tanvir: "11:15",
  nusrat: "12:00",
  fahim: "09:00",
};

type DoctorAppointment = {
  id: string;
  patientId: string | null;
  patientName: string;
  patientContact: string;
  visitType: string;
  dateKey: (typeof doctorWeek)[number]["key"];
  time: string;
  source: "sample" | "entered";
};

function formatAppointmentTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`;
}

function DoctorAppointments() {
  const [selectedDate, setSelectedDate] = useState<(typeof doctorWeek)[number]["key"]>(doctorWeek[0].key);
  const completedAppointments = useDemoStore((state) => state.completedAppointments);
  const completeAppointment = useDemoStore((state) => state.completeAppointment);
  const [appointments, setAppointments] = useState<DoctorAppointment[]>(() => patients.map((patient) => ({
    id: patient.id,
    patientId: patient.id,
    patientName: patient.name,
    patientContact: "",
    visitType: patient.condition,
    dateKey: doctorWeek[0].key,
    time: initialAppointmentTimes[patient.id],
    source: "sample",
  })));
  const [showAdd, setShowAdd] = useState(false);
  const [newPatientName, setNewPatientName] = useState("");
  const [newPatientContact, setNewPatientContact] = useState("");
  const [newVisitType, setNewVisitType] = useState("");
  const [newAppointmentDate, setNewAppointmentDate] = useState<(typeof doctorWeek)[number]["key"]>(doctorWeek[0].key);
  const [newAppointmentTime, setNewAppointmentTime] = useState("09:00");
  const selectedAppointments = appointments.filter((appointment) => appointment.dateKey === selectedDate);
  const selectedDay = doctorWeek.find((day) => day.key === selectedDate)!;

  return <>
    <PageHeading section="appointments" action={<button className="ui-button primary" type="button" onClick={() => { setNewAppointmentDate(selectedDate); setNewPatientName(""); setNewPatientContact(""); setNewVisitType(""); setNewAppointmentTime("09:00"); setShowAdd(true); }}><Plus size={13} /> Add appointment</button>} />
    <div className="calendar-strip" role="group" aria-label="Select appointment date">
      {doctorWeek.map((day) => (
        <button className={`calendar-day${selectedDate === day.key ? " selected" : ""}`} type="button" key={day.key} aria-pressed={selectedDate === day.key} onClick={() => setSelectedDate(day.key)}>
          {day.day}<b>{day.date}</b>
        </button>
      ))}
    </div>
    <Panel title="Upcoming consultations" subtitle={`Appointments for ${selectedDay.day} ${selectedDay.date}`}>
      {selectedAppointments.length ? <div className="table-wrap"><table className="data-table"><thead><tr><th>Time</th><th>Patient</th><th>Visit type</th><th>Record</th><th>Status</th><th>Action</th></tr></thead><tbody>
        {selectedAppointments.map((appointment) => {
          const completed = completedAppointments.includes(appointment.patientId ?? appointment.id);
          return <tr key={appointment.id}>
          <td>{formatAppointmentTime(appointment.time)}</td>
          <td><span className="table-primary">{appointment.patientName}</span>{appointment.patientContact && <span className="table-secondary">{appointment.patientContact}</span>}</td>
          <td>{appointment.visitType}</td>
          <td><span className="status-badge">{appointment.source === "sample" ? "Fictional sample" : "Entered this session"}</span></td>
          <td><span className={`status-badge${completed ? " neutral" : " pending"}`}>{completed ? "Completed" : "Upcoming"}</span></td>
          <td><button className="table-action-link" type="button" disabled={completed} onClick={() => {
            const visitTime = formatAppointmentTime(appointment.time);
            const knownPatient = patients.find((patient) => patient.id === appointment.patientId);
            completeAppointment(appointment.patientId ?? appointment.id, {
              id: `visit-${appointment.id}`,
              name: appointment.patientName,
              age: knownPatient?.age ?? "Not recorded",
              condition: appointment.visitType,
              nextVisit: `${selectedDay.day} ${selectedDay.date} · ${visitTime}`,
              consentStatus: "Not recorded",
              notes: "Appointment marked complete.",
              status: "Completed",
            });
            toast.success(appointment.patientId ? "Visit marked complete. The patient can now see the update." : "Appointment marked complete.");
          }}>{completed ? "Completed" : "Mark complete"}</button></td>
        </tr>;
        })}
      </tbody></table></div> : <div className="empty-state"><b>No appointments scheduled</b><p>Add an appointment for this date to see it here.</p></div>}
    </Panel>
    {showAdd && <Modal title="Add appointment" description="Appointments are kept only while this page is open; they are not sent to a clinic." onClose={() => setShowAdd(false)}>
      <form className="modal-form" onSubmit={(event) => {
        event.preventDefault();
        const patientName = newPatientName.trim();
        const visitType = newVisitType.trim();
        if (!patientName || !visitType) {
          toast.error("Enter the patient name and visit type.");
          return;
        }
        setAppointments((current) => [...current, {
          id: crypto.randomUUID(),
          patientId: patients.find((patient) => patient.name.toLowerCase() === patientName.toLowerCase())?.id ?? null,
          patientName,
          patientContact: newPatientContact.trim(),
          visitType,
          dateKey: newAppointmentDate,
          time: newAppointmentTime,
          source: "entered",
        }]);
        setSelectedDate(newAppointmentDate);
        setShowAdd(false);
        toast.success("Appointment added to this page.");
      }}>
        <div className="field"><label htmlFor="appointment-patient">Patient name</label><input id="appointment-patient" value={newPatientName} onChange={(event) => setNewPatientName(event.target.value)} placeholder="Enter patient name" required /></div>
        <div className="field"><label htmlFor="appointment-contact">Contact number (optional)</label><input id="appointment-contact" type="tel" value={newPatientContact} onChange={(event) => setNewPatientContact(event.target.value)} placeholder="Enter contact number" /></div>
        <div className="field"><label htmlFor="appointment-visit-type">Visit type</label><input id="appointment-visit-type" value={newVisitType} onChange={(event) => setNewVisitType(event.target.value)} placeholder="e.g. Routine follow-up" required /></div>
        <div className="field"><label htmlFor="appointment-date">Date</label><select id="appointment-date" value={newAppointmentDate} onChange={(event) => {
          const day = doctorWeek.find((item) => item.key === event.target.value);
          if (day) setNewAppointmentDate(day.key);
        }}>{doctorWeek.map((day) => <option key={day.key} value={day.key}>{day.day} {day.date}</option>)}</select></div>
        <div className="field"><label htmlFor="appointment-time">Time</label><input id="appointment-time" type="time" value={newAppointmentTime} onChange={(event) => setNewAppointmentTime(event.target.value)} required /></div>
        <div className="modal-actions"><button className="ui-button" type="button" onClick={() => setShowAdd(false)}>Cancel</button><button className="ui-button primary" type="submit">Add appointment</button></div>
      </form>
    </Modal>}
  </>;
}

function MaternalDashboard() {
  const [visited, setVisited] = useState<string[]>([]);
  return <><PageHeading section="maternal" action={<button className="ui-button primary" type="button" onClick={() => toast.info("Pregnancy profiles are not available yet.")}><Plus size={13} /> Add profile</button>} /><div className="notice-banner warning"><ShieldCheck size={13} /><span>Fictional maternal care examples only. This dashboard does not produce diagnoses, alerts, or clinical risk predictions.</span></div><StatCards items={[
    { label: "Sample pregnancy profiles", value: "18", change: "+2 this month", icon: <UsersRound size={15} />, tint: "mint-icon" },
    { label: "Visits scheduled", value: "06", change: "This week", icon: <CalendarDays size={15} />, tint: "blue-icon" },
    { label: "Follow-ups due", value: "03", change: "Review schedule", icon: <BellRing size={15} />, tint: "peach-icon", warning: true },
    { label: "Clinician-reviewed notes", value: "12", change: "Sample records", icon: <BadgeCheck size={15} />, tint: "purple-icon" },
  ]} /><Panel title="Antenatal visit schedule" subtitle="Fictional records · sample values only"><div className="table-wrap"><table className="data-table"><thead><tr><th>Patient</th><th>Area</th><th>Pregnancy stage</th><th>Next visit</th><th>Review status</th><th>Action</th></tr></thead><tbody>{maternalVisits.map((visit) => <tr key={visit.name}><td><span className="table-primary">{visit.name}</span><span className="table-secondary">Fictional community profile</span></td><td>{visit.area}</td><td>{visit.week}</td><td>{visit.nextVisit}</td><td><span className={`status-badge${visited.includes(visit.name) ? "" : " pending"}`}>{visited.includes(visit.name) ? "Visit logged" : "Clinician reviewed"}</span></td><td><button className="table-action-link" type="button" onClick={() => { setVisited((list) => list.includes(visit.name) ? list : [...list, visit.name]); toast.success("Sample follow-up marked complete."); }}>Log follow-up</button></td></tr>)}</tbody></table></div></Panel><div className="content-grid equal"><Panel title="Care visit timeline" subtitle="Example steps for a community follow-up"><div className="schedule-list"><div className="schedule-item"><span className="schedule-indicator"><Check size={12} /></span><span className="schedule-copy"><b>Routine antenatal visit</b><small>10 May · Fictional record</small></span><span className="status-badge">Complete</span></div><div className="schedule-item"><span className="schedule-indicator amber"><CalendarDays size={12} /></span><span className="schedule-copy"><b>Next scheduled check-in</b><small>18 May · Sample schedule</small></span><span className="status-badge pending">Planned</span></div></div></Panel><Panel title="Referral coordination" subtitle="Sample follow-up status"><div className="notice-banner"><Stethoscope size={13} /><span>One fictional referral is marked as awaiting clinician review. Follow your organization’s established clinical workflow.</span></div></Panel></div></>;
}

const adminRoles: { label: string; count: string; icon: LucideIcon }[] = [
  { label: "Patients", count: "2,248", icon: UsersRound },
  { label: "Pharmacies", count: "186", icon: Store },
  { label: "Doctors", count: "94", icon: Stethoscope },
  { label: "Health workers", count: "312", icon: HeartPulse },
];

function AdminDashboard() {
  return <><PageHeading section="dashboard" title="Platform overview" subtitle="A snapshot of the SwasthyaSetu sample ecosystem." action={<button type="button" className="ui-button" onClick={() => toast.info("Export is not connected; all data is mock data.")}><FileText size={13} /> Export overview</button>} /><StatCards items={[
    { label: "Sample users", value: "2,840", change: "+12.8%", icon: <UsersRound size={15} />, tint: "mint-icon" },
    { label: "Pharmacy partners", value: "186", change: "+8 this month", icon: <Store size={15} />, tint: "blue-icon" },
    { label: "Healthcare providers", value: "94", change: "+6 this month", icon: <Stethoscope size={15} />, tint: "peach-icon" },
    { label: "Health workers", value: "312", change: "+18 this month", icon: <HeartPulse size={15} />, tint: "purple-icon" },
  ]} /><div className="content-grid"><SalesChart /><Panel title="Platform activity" subtitle="Illustrative sample event summary"><div className="activity-stats"><div><b>1,284</b><small>Prescription records</small></div><div><b>682</b><small>Pharmacy searches</small></div><div><b>95.4%</b><small>Sample availability</small></div></div><div className="notice-banner warning"><AlertCircle size={13} /><span>All counts and activity metrics on this admin dashboard are mock data.</span></div></Panel></div><div className="content-grid equal"><Panel title="Participating pharmacies" subtitle="Sample partner accounts"><div className="schedule-list">{pharmacies.slice(0, 3).map((pharmacy) => <div className="schedule-item" key={pharmacy.name}><span className="schedule-indicator"><Store size={12} /></span><span className="schedule-copy"><b>{pharmacy.name}</b><small>{pharmacy.area}</small></span><span className="status-badge">Sample partner</span></div>)}</div></Panel><Panel title="User management" subtitle="Role overview"><div className="admin-roles">{adminRoles.map(({ label, count, icon: Icon }) => <div key={label}><Icon size={14} /><span>{label}</span><b>{count}</b><button type="button" aria-label={`Manage ${label}`} onClick={() => toast.info(`${label} management is a mock admin interaction.`)}>Manage</button></div>)}</div></Panel></div></>;
}

function Modal({ title, description, onClose, children }: { title: string; description: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><h2 id="modal-title">{title}</h2><p>{description}</p></div><button className="icon-close" type="button" aria-label="Close dialog" onClick={onClose}><X size={14} /></button></div>{children}</section></div>;
}

export function PageContent({ role, section }: Props) {
  const [reminders, setReminders] = useState(initialReminders);
  const [inventory, setInventory] = useState(initialInventory);
  const toggleReminder = (index: number) => {
    const wasDone = reminders[index]?.done;
    setReminders((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, done: !item.done } : item));
    toast.success(wasDone ? "Reminder moved back to pending." : "Medication reminder marked complete.");
  };

  if (role === "patient") {
    if (section === "prescriptions") return <main className="page-content"><PrescriptionStudio /></main>;
    if (section === "medications") return <main className="page-content"><Medications reminders={reminders} onToggle={toggleReminder} /></main>;
    if (section === "pharmacies") return <main className="page-content"><Pharmacies /></main>;
    if (section === "assistant") return <main className="page-content"><Assistant /></main>;
    if (section === "health") return <main className="page-content"><HealthRecords /></main>;
    return <main className="page-content"><PatientDashboard reminders={reminders} onToggle={toggleReminder} /></main>;
  }
  if (role === "pharmacy") {
    if (section === "inventory") return <main className="page-content"><Inventory inventory={inventory} setInventory={setInventory} /></main>;
    if (section === "orders") return <main className="page-content"><PharmacyOrders /></main>;
    if (section === "analytics") return <main className="page-content"><PharmacyAnalytics /></main>;
    return <main className="page-content"><PharmacyDashboard inventory={inventory} /></main>;
  }
  if (role === "doctor") {
    if (section === "patients") return <main className="page-content"><DoctorPatients /></main>;
    if (section === "appointments") return <main className="page-content"><DoctorAppointments /></main>;
    return <main className="page-content"><DoctorDashboard /></main>;
  }
  if (role === "health-worker") return <main className="page-content"><MaternalDashboard /></main>;
  return <main className="page-content"><AdminDashboard /></main>;
}

