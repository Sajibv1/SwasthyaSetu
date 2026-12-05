import type { ChartPoint } from "@/types/domain";

export const adherenceData: ChartPoint[] = [
  { day: "Mon", taken: 82, scheduled: 100 },
  { day: "Tue", taken: 96, scheduled: 100 },
  { day: "Wed", taken: 74, scheduled: 100 },
  { day: "Thu", taken: 91, scheduled: 100 },
  { day: "Fri", taken: 100, scheduled: 100 },
  { day: "Sat", taken: 85, scheduled: 100 },
  { day: "Sun", taken: 94, scheduled: 100 },
];

export const previousAdherenceData: ChartPoint[] = [
  { day: "Mon", taken: 91, scheduled: 100 },
  { day: "Tue", taken: 72, scheduled: 100 },
  { day: "Wed", taken: 88, scheduled: 100 },
  { day: "Thu", taken: 79, scheduled: 100 },
  { day: "Fri", taken: 95, scheduled: 100 },
  { day: "Sat", taken: 83, scheduled: 100 },
  { day: "Sun", taken: 90, scheduled: 100 },
];

export const salesData: ChartPoint[] = [
  { day: "Mon", sales: 4200, orders: 32 },
  { day: "Tue", sales: 5600, orders: 45 },
  { day: "Wed", sales: 4800, orders: 38 },
  { day: "Thu", sales: 6900, orders: 54 },
  { day: "Fri", sales: 6100, orders: 48 },
  { day: "Sat", sales: 8400, orders: 68 },
  { day: "Sun", sales: 7200, orders: 59 },
];

export const previousSalesData: ChartPoint[] = [
  { day: "Mon", sales: 3900, orders: 28 },
  { day: "Tue", sales: 4600, orders: 37 },
  { day: "Wed", sales: 5300, orders: 42 },
  { day: "Thu", sales: 6100, orders: 49 },
  { day: "Fri", sales: 5800, orders: 45 },
  { day: "Sat", sales: 7900, orders: 61 },
  { day: "Sun", sales: 6800, orders: 52 },
];

export const glucoseWeek: ChartPoint[] = [
  { day: "Mon", glucose: 6.2 },
  { day: "Tue", glucose: 5.8 },
  { day: "Wed", glucose: 6.5 },
  { day: "Thu", glucose: 6.1 },
  { day: "Fri", glucose: 5.9 },
  { day: "Sat", glucose: 6.4 },
  { day: "Sun", glucose: 6.0 },
];

export const glucoseMonth: ChartPoint[] = [
  { day: "Wk 1", glucose: 6.4 },
  { day: "Wk 2", glucose: 6.1 },
  { day: "Wk 3", glucose: 5.9 },
  { day: "Wk 4", glucose: 6.0 },
];

export const pressureWeek: ChartPoint[] = [
  { day: "Mon", systolic: 122, diastolic: 80 },
  { day: "Tue", systolic: 118, diastolic: 78 },
  { day: "Wed", systolic: 126, diastolic: 82 },
  { day: "Thu", systolic: 120, diastolic: 79 },
  { day: "Fri", systolic: 119, diastolic: 77 },
  { day: "Sat", systolic: 124, diastolic: 81 },
  { day: "Sun", systolic: 121, diastolic: 80 },
];

export const pressureMonth: ChartPoint[] = [
  { day: "Wk 1", systolic: 126, diastolic: 82 },
  { day: "Wk 2", systolic: 122, diastolic: 80 },
  { day: "Wk 3", systolic: 119, diastolic: 78 },
  { day: "Wk 4", systolic: 121, diastolic: 80 },
];

export const initialMeals = [
  { id: "meal-1", name: "Rice, lentils, and vegetables", time: "Breakfast · 8:10 AM", note: "Sample meal log entry" },
  { id: "meal-2", name: "Grilled fish and salad", time: "Lunch · 1:20 PM", note: "Sample meal log entry" },
];

export const orderRows = [
  { id: "ORD-2048", customer: "Sample customer A", items: "Metformin 500 mg", total: "৳ 120", status: "New" as const },
  { id: "ORD-2047", customer: "Sample customer B", items: "4 items", total: "৳ 1,120", status: "Preparing" as const },
  { id: "ORD-2046", customer: "Sample customer C", items: "Paracetamol 500 mg", total: "৳ 40", status: "Ready" as const },
  { id: "ORD-2045", customer: "Sample customer D", items: "3 items", total: "৳ 760", status: "Completed" as const },
];
