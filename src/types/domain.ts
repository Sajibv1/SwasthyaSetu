export type Role = "patient" | "pharmacy" | "doctor" | "health-worker" | "admin";

export type Language = "en" | "bn";

export type DemoAccount = {
  role: Role;
  name: string;
  email: string;
  password: string;
  title: string;
};

export type NavLink = {
  label: string;
  href: string;
  icon: string;
};

export type StockLevel = "In stock" | "Limited" | "Out of stock";

export type CatalogMedicine = {
  id: string;
  brand: string;
  generic: string;
  strength: string;
  category: string;
};

export type PharmacyStock = {
  medicineId: string;
  price: number;
  stock: StockLevel;
};

export type Pharmacy = {
  id: string;
  name: string;
  area: string;
  address: string;
  city: string;
  distance: string;
  rating: string;
  open: boolean;
  hours: string;
  phone: string;
  tint: "green" | "blue" | "peach" | "purple";
  stock: PharmacyStock[];
};

export type InventoryItem = {
  id: string;
  name: string;
  generic: string;
  category: string;
  stock: number;
  reorder: number;
  price: number;
  expiry: string;
  expiresSoon: boolean;
};

export type OrderStatus = "New" | "Preparing" | "Ready" | "Completed";

export type DemoOrder = {
  id: string;
  customer: string;
  items: string;
  total: string;
  status: OrderStatus;
  pharmacyId?: string;
};

export type Reminder = {
  id: string;
  name: string;
  detail: string;
  time: string;
  done: boolean;
};

export type PatientMedicine = {
  id: string;
  name: string;
  strength: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  remaining: string;
  withFood: boolean;
};

export type ExtractedField = "name" | "strength" | "dosage" | "frequency" | "duration" | "instructions";

export type ExtractedMedicine = {
  id: string;
  name: string;
  strength: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  confidence: Record<ExtractedField, number>;
};

export type PrescriptionRecord = {
  id: string;
  title: string;
  provider: string;
  date: string;
  status: string;
  medicineCount: number;
  medicines: ExtractedMedicine[];
};

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  time: string;
  type: string;
  dateLabel: string;
  day: string;
  month: string;
};

export type DemoPatient = {
  id: string;
  name: string;
  age: string;
  sex: string;
  area: string;
  condition: string;
  visit: string;
  initials: string;
  consent: string;
  notes: string;
  prescriptions: { medicine: string; date: string; status: string }[];
};

export type PatientRecord = {
  id: string;
  name: string;
  age: string;
  condition: string;
  nextVisit: string;
  consentStatus: "Confirmed" | "Pending" | "Not recorded";
  notes: string;
  status?: "Completed";
};

export type MaternalProfile = {
  id: string;
  name: string;
  age: string;
  area: string;
  week: string;
  edd: string;
  nextVisit: string;
  phone: string;
  consent: string;
  visits: { date: string; label: string; note: string; done: boolean }[];
  bp: { date: string; reading: string }[];
  referrals: { to: string; reason: string; status: string }[];
};

export type AdminUser = {
  id: string;
  name: string;
  role: string;
  area: string;
  status: "Active" | "Invited";
};

export type ChartPoint = {
  day: string;
  taken?: number;
  scheduled?: number;
  sales?: number;
  orders?: number;
  glucose?: number;
  systolic?: number;
  diastolic?: number;
  value?: number;
};
