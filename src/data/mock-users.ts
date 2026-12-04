import type { AdminUser } from "@/types/domain";

export const adminUsers: AdminUser[] = [
  { id: "u1", name: "Samira Rahman", role: "Patient", area: "Dhanmondi", status: "Active" },
  { id: "u2", name: "Tanvir Ahmed", role: "Patient", area: "Mohammadpur", status: "Active" },
  { id: "u3", name: "Green Cross Pharmacy", role: "Pharmacy", area: "Dhanmondi", status: "Active" },
  { id: "u4", name: "CarePoint Pharmacy", role: "Pharmacy", area: "Chattogram", status: "Invited" },
  { id: "u5", name: "Dr. Ayesha Rahman", role: "Doctor", area: "Dhaka", status: "Active" },
  { id: "u6", name: "Dr. S. Kabir", role: "Doctor", area: "Dhaka", status: "Active" },
  { id: "u7", name: "Nasreen Akter", role: "Health worker", area: "Dhanmondi", status: "Active" },
  { id: "u8", name: "Karim Hossain", role: "Health worker", area: "Mohammadpur", status: "Invited" },
];

export const platformSeries = [
  { day: "Jun", users: 980 },
  { day: "Jul", users: 1240 },
  { day: "Aug", users: 1510 },
  { day: "Sep", users: 1760 },
  { day: "Oct", users: 2100 },
  { day: "Nov", users: 2480 },
  { day: "Dec", users: 2840 },
];
