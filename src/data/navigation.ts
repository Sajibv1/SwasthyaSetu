import type { DemoAccount, NavLink, Role } from "@/types/domain";

export const roleNames: Record<Role, string> = {
  patient: "Patient",
  pharmacy: "Pharmacy",
  doctor: "Doctor",
  "health-worker": "Health worker",
  admin: "Admin",
};

export const roleLinks: Record<Role, NavLink[]> = {
  patient: [
    { label: "Overview", href: "/patient/dashboard", icon: "dashboard" },
    { label: "Prescriptions", href: "/patient/prescriptions", icon: "prescription" },
    { label: "My medications", href: "/patient/medications", icon: "medication" },
    { label: "Find a pharmacy", href: "/patient/pharmacies", icon: "pharmacy" },
    { label: "Health assistant", href: "/patient/assistant", icon: "assistant" },
    { label: "Health records", href: "/patient/health", icon: "health" },
  ],
  pharmacy: [
    { label: "Overview", href: "/pharmacy/dashboard", icon: "dashboard" },
    { label: "Inventory", href: "/pharmacy/inventory", icon: "inventory" },
    { label: "Orders", href: "/pharmacy/orders", icon: "orders" },
    { label: "Demand insights", href: "/pharmacy/analytics", icon: "analytics" },
  ],
  doctor: [
    { label: "Overview", href: "/doctor/dashboard", icon: "dashboard" },
    { label: "Patients", href: "/doctor/patients", icon: "patients" },
    { label: "Appointments", href: "/doctor/appointments", icon: "appointments" },
  ],
  "health-worker": [
    { label: "Maternal care", href: "/health-worker/maternal", icon: "maternal" },
  ],
  admin: [
    { label: "Overview", href: "/admin/dashboard", icon: "dashboard" },
    { label: "Users", href: "/admin/users", icon: "patients" },
    { label: "Pharmacies", href: "/admin/pharmacies", icon: "pharmacy" },
    { label: "Analytics", href: "/admin/analytics", icon: "analytics" },
  ],
};

export const roles: Role[] = ["patient", "pharmacy", "doctor", "health-worker", "admin"];

export const demoAccounts: DemoAccount[] = [
  { role: "patient", name: "Samira Rahman", email: "samira@demo.swasthyasetu.app", password: "patient-demo", title: "Patient sample" },
  { role: "pharmacy", name: "Green Cross Pharmacy", email: "greencross@demo.swasthyasetu.app", password: "pharmacy-demo", title: "Pharmacy sample" },
  { role: "doctor", name: "Dr. Ayesha Rahman", email: "dr.rahman@demo.swasthyasetu.app", password: "doctor-demo", title: "Doctor sample" },
  { role: "health-worker", name: "Nasreen Akter", email: "nasreen@demo.swasthyasetu.app", password: "worker-demo", title: "Health worker sample" },
  { role: "admin", name: "Platform admin", email: "admin@demo.swasthyasetu.app", password: "admin-demo", title: "Admin sample" },
];

export const bengaliLabels: Record<string, string> = {
  Patient: "রোগী",
  Pharmacy: "ফার্মেসি",
  Doctor: "ডাক্তার",
  "Health worker": "স্বাস্থ্যকর্মী",
  Admin: "অ্যাডমিন",
  Overview: "সারসংক্ষেপ",
  Prescriptions: "প্রেসক্রিপশন",
  "My medications": "আমার ওষুধ",
  "Find a pharmacy": "ফার্মেসি খুঁজুন",
  "Health assistant": "স্বাস্থ্য সহায়ক",
  "Health records": "স্বাস্থ্য রেকর্ড",
  Inventory: "ইনভেন্টরি",
  Orders: "অর্ডার",
  "Demand insights": "চাহিদার বিশ্লেষণ",
  Patients: "রোগীরা",
  Appointments: "অ্যাপয়েন্টমেন্ট",
  "Maternal care": "মাতৃস্বাস্থ্য",
  Users: "ব্যবহারকারী",
  Pharmacies: "ফার্মেসি",
  Analytics: "বিশ্লেষণ",
};
