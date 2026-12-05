"use client";

import { create } from "zustand";
import { initialMedicines, initialReminders } from "@/data/mock-medicines";
import { initialInventory } from "@/data/mock-pharmacies";
import { orderRows } from "@/data/mock-health-records";
import { initialMeals } from "@/data/mock-health-records";
import type { DemoOrder, InventoryItem, Language, PatientMedicine, PatientRecord, Reminder } from "@/types/domain";

type ReminderSettings = {
  morning: boolean;
  afternoon: boolean;
  evening: boolean;
  previewSound: boolean;
};

type Meal = { id: string; name: string; time: string; note: string };

type DemoState = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  reminders: Reminder[];
  toggleReminder: (id: string) => void;
  reminderSettings: ReminderSettings;
  setReminderSetting: (key: keyof ReminderSettings, value: boolean) => void;
  medicines: PatientMedicine[];
  addMedicines: (items: PatientMedicine[]) => void;
  inventory: InventoryItem[];
  addInventory: (item: InventoryItem) => void;
  updateInventory: (id: string, patch: Partial<InventoryItem>) => void;
  orders: DemoOrder[];
  advanceOrder: (id: string) => void;
  addOrder: (order: DemoOrder) => void;
  patientRecords: PatientRecord[];
  addPatientRecord: (record: PatientRecord) => void;
  completedAppointments: string[];
  completeAppointment: (id: string, record: PatientRecord) => void;
  loggedVisits: string[];
  logVisit: (id: string) => void;
  meals: Meal[];
  addMeal: (meal: Meal) => void;
  suspendedPharmacies: string[];
  togglePharmacy: (id: string) => void;
};

const nextStatus = {
  New: "Preparing",
  Preparing: "Ready",
  Ready: "Completed",
  Completed: "Completed",
} as const;

export const useDemoStore = create<DemoState>((set) => ({
  language: "en",
  setLanguage: (language) => set({ language }),
  toggleLanguage: () => set((state) => ({ language: state.language === "en" ? "bn" : "en" })),
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  reminders: initialReminders,
  toggleReminder: (id) => set((state) => ({
    reminders: state.reminders.map((item) => item.id === id ? { ...item, done: !item.done } : item),
  })),
  reminderSettings: { morning: true, afternoon: true, evening: true, previewSound: false },
  setReminderSetting: (key, value) => set((state) => ({
    reminderSettings: { ...state.reminderSettings, [key]: value },
  })),
  medicines: initialMedicines,
  addMedicines: (items) => set((state) => ({ medicines: [...items, ...state.medicines.filter((item) => !items.some((next) => next.name === item.name))] })),
  inventory: initialInventory,
  addInventory: (item) => set((state) => ({ inventory: [item, ...state.inventory] })),
  updateInventory: (id, patch) => set((state) => ({
    inventory: state.inventory.map((item) => item.id === id ? { ...item, ...patch } : item),
  })),
  orders: orderRows,
  advanceOrder: (id) => set((state) => ({
    orders: state.orders.map((order) => order.id === id ? { ...order, status: nextStatus[order.status] } : order),
  })),
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  patientRecords: [],
  addPatientRecord: (record) => set((state) => ({ patientRecords: [record, ...state.patientRecords] })),
  completedAppointments: [],
  completeAppointment: (id, record) => set((state) => ({
    completedAppointments: state.completedAppointments.includes(id) ? state.completedAppointments : [...state.completedAppointments, id],
    patientRecords: state.patientRecords.some((item) => item.id === record.id)
      ? state.patientRecords.map((item) => item.id === record.id ? record : item)
      : [record, ...state.patientRecords],
  })),
  loggedVisits: [],
  logVisit: (id) => set((state) => ({
    loggedVisits: state.loggedVisits.includes(id) ? state.loggedVisits : [...state.loggedVisits, id],
  })),
  meals: initialMeals,
  addMeal: (meal) => set((state) => ({ meals: [meal, ...state.meals] })),
  suspendedPharmacies: [],
  togglePharmacy: (id) => set((state) => ({
    suspendedPharmacies: state.suspendedPharmacies.includes(id)
      ? state.suspendedPharmacies.filter((item) => item !== id)
      : [...state.suspendedPharmacies, id],
  })),
}));
