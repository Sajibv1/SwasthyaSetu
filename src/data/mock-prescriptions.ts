import type { PrescriptionRecord } from "@/types/domain";
import { sampleExtraction } from "@/data/mock-medicines";

export const prescriptionHistory: PrescriptionRecord[] = [
  {
    id: "rx-204",
    title: "Metformin · Vitamin D3",
    provider: "Dr. Ayesha Rahman",
    date: "12 May 2026",
    status: "Reviewed",
    medicineCount: 2,
    medicines: sampleExtraction,
  },
  {
    id: "rx-188",
    title: "Omeprazole 20 mg",
    provider: "Dr. S. Kabir",
    date: "29 Apr 2026",
    status: "Sample record",
    medicineCount: 1,
    medicines: [
      {
        id: "ex3",
        name: "Omeprazole",
        strength: "20 mg",
        dosage: "1 capsule",
        frequency: "Once daily",
        duration: "21 days",
        instructions: "Before breakfast",
        confidence: { name: 0.93, strength: 0.9, dosage: 0.89, frequency: 0.87, duration: 0.85, instructions: 0.7 },
      },
    ],
  },
];
