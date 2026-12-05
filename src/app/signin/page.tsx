"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Store,
  UsersRound,
} from "lucide-react";
import { roleLinks, type Role } from "@/data/demo-data";

const roleOptions: { value: Role; label: string; note: string; icon: typeof UsersRound }[] = [
  { value: "patient", label: "Patient", note: "Your personal care space", icon: HeartPulse },
  { value: "pharmacy", label: "Pharmacy", note: "Inventory and orders", icon: Store },
  { value: "doctor", label: "Doctor", note: "Patients and appointments", icon: Stethoscope },
  { value: "health-worker", label: "Health worker", note: "Community maternal care", icon: UsersRound },
  { value: "admin", label: "Admin", note: "Platform overview", icon: ShieldCheck },
];

export default function SignInPage() {
  const [role, setRole] = useState<Role>("patient");
  return (
    <main className="signin-page">
      <section className="signin-aside">
        <Link href="/" className="brand-lockup">
          <span className="brand-mark"><HeartPulse size={19} /></span>
          <span><strong>SwasthyaSetu</strong><small>স্বাস্থ্যসেতু</small></span>
        </Link>
        <div className="signin-message">
          <div className="eyebrow"><span className="eyebrow-dot" /> A MORE CONNECTED CARE JOURNEY</div>
          <h1>Healthcare,<br /><em>within reach.</em></h1>
          <p>Explore a thoughtfully connected healthcare experience, built around people and their communities.</p>
        </div>
        <small>Frontend-only experience · Fictional sample information</small>
      </section>
      <section className="signin-main">
        <div className="signin-card">
          <Link className="back-home" href="/"><ArrowLeft size={13} /> Back to home</Link>
          <h2>Choose a workspace</h2>
          <p>Choose a workspace to see SwasthyaSetu from a different perspective.</p>
          <div className="role-choice" role="group" aria-label="Choose a workspace">
            {roleOptions.map(({ value, label, note, icon: Icon }) => (
              <button type="button" className={`role-option${role === value ? " selected" : ""}`} onClick={() => setRole(value)} key={value} aria-pressed={role === value}>
                <Icon size={16} /><span><b>{label}</b><small>{note}</small></span>
              </button>
            ))}
          </div>
          <Link className="button button-primary button-large full-width" href={roleLinks[role][0].href}>Continue to {roleOptions.find((item) => item.value === role)?.label} view <ArrowRight size={15} /></Link>
          <div className="signin-note">No account or password needed.<br />This prototype uses fictional sample data and local interactions only.</div>
        </div>
      </section>
    </main>
  );
}
