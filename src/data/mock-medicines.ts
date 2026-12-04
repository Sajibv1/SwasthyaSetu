import type { CatalogMedicine, ExtractedMedicine, PatientMedicine, Reminder } from "@/types/domain";

export const catalog: CatalogMedicine[] = [
  { id: "metformin", brand: "Glycomet", generic: "Metformin", strength: "500 mg", category: "Diabetes care" },
  { id: "paracetamol", brand: "Napa", generic: "Paracetamol", strength: "500 mg", category: "Pain relief" },
  { id: "omeprazole", brand: "Seclo", generic: "Omeprazole", strength: "20 mg", category: "Digestive health" },
  { id: "amlodipine", brand: "Amdocal", generic: "Amlodipine", strength: "5 mg", category: "Hypertension" },
  { id: "cetirizine", brand: "Alerid", generic: "Cetirizine", strength: "10 mg", category: "Allergy care" },
  { id: "folic", brand: "Folvit", generic: "Folic acid", strength: "5 mg", category: "Maternal care" },
  { id: "amoxicillin", brand: "Moxacil", generic: "Amoxicillin", strength: "500 mg", category: "Antibiotics" },
  { id: "vitamind", brand: "A-Vit", generic: "Vitamin D3", strength: "1000 IU", category: "Supplements" },
];

export const categories = ["All", ...Array.from(new Set(catalog.map((item) => item.category)))];

export const initialReminders: Reminder[] = [
  { id: "r1", name: "Vitamin D3", detail: "1 tablet · After breakfast", time: "08:00 AM", done: true },
  { id: "r2", name: "Metformin 500 mg", detail: "1 tablet · After lunch", time: "12:30 PM", done: false },
  { id: "r3", name: "Metformin 500 mg", detail: "1 tablet · After dinner", time: "08:00 PM", done: false },
];

export const initialMedicines: PatientMedicine[] = [
  { id: "m1", name: "Metformin", strength: "500 mg", dosage: "1 tablet", frequency: "Twice daily", duration: "30 days", instructions: "After breakfast and dinner", remaining: "8 days remaining", withFood: true },
  { id: "m2", name: "Vitamin D3", strength: "1000 IU", dosage: "1 tablet", frequency: "Once daily", duration: "14 days", instructions: "After breakfast", remaining: "12 days remaining", withFood: true },
  { id: "m3", name: "Omeprazole", strength: "20 mg", dosage: "1 capsule", frequency: "Once daily", duration: "21 days", instructions: "Before breakfast", remaining: "21 days remaining", withFood: false },
];

export const sampleExtraction: ExtractedMedicine[] = [
  {
    id: "ex1",
    name: "Metformin",
    strength: "500 mg",
    dosage: "1 tablet",
    frequency: "Twice daily",
    duration: "30 days",
    instructions: "After breakfast and dinner",
    confidence: { name: 0.97, strength: 0.94, dosage: 0.91, frequency: 0.64, duration: 0.9, instructions: 0.58 },
  },
  {
    id: "ex2",
    name: "Vitamin D3",
    strength: "1000 IU",
    dosage: "1 tablet",
    frequency: "Once daily",
    duration: "14 days",
    instructions: "After breakfast",
    confidence: { name: 0.9, strength: 0.72, dosage: 0.88, frequency: 0.86, duration: 0.84, instructions: 0.8 },
  },
];

export const weekDays = [
  { key: "mon", label: "MON", date: "14" },
  { key: "tue", label: "TUE", date: "15" },
  { key: "wed", label: "WED", date: "16" },
  { key: "thu", label: "THU", date: "17" },
  { key: "fri", label: "FRI", date: "18" },
  { key: "sat", label: "SAT", date: "19" },
  { key: "sun", label: "SUN", date: "20" },
];
