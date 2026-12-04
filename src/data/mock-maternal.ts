import type { MaternalProfile } from "@/types/domain";

export const maternalProfiles: MaternalProfile[] = [
  {
    id: "mina",
    name: "Mina Akter",
    age: "26 years",
    area: "Ward 7 · Dhanmondi",
    week: "28 weeks",
    edd: "02 Mar 2027",
    nextVisit: "Today · 3:00 PM",
    phone: "+880 1700-110001",
    consent: "Fictional consent recorded for this demonstration profile",
    visits: [
      { date: "12 Oct 2026", label: "Booking visit", note: "Profile created. Sample history taken.", done: true },
      { date: "16 Nov 2026", label: "Antenatal visit", note: "Weight and blood pressure recorded as sample values.", done: true },
      { date: "14 Dec 2026", label: "Scheduled check-in", note: "Visit is on the sample calendar.", done: false },
    ],
    bp: [
      { date: "16 Nov 2026", reading: "118/76 mmHg" },
      { date: "02 Dec 2026", reading: "120/78 mmHg" },
    ],
    referrals: [{ to: "Upazila health complex", reason: "Routine specialist discussion", status: "Clinician reviewed" }],
  },
  {
    id: "rokeya",
    name: "Rokeya Begum",
    age: "31 years",
    area: "Ward 4 · Lalmatia",
    week: "32 weeks",
    edd: "04 Feb 2027",
    nextVisit: "Today · 4:30 PM",
    phone: "+880 1700-110002",
    consent: "Fictional consent recorded for this demonstration profile",
    visits: [
      { date: "01 Sep 2026", label: "Booking visit", note: "Sample registration.", done: true },
      { date: "20 Nov 2026", label: "Antenatal visit", note: "Follow-up note for the demo timeline.", done: true },
      { date: "14 Dec 2026", label: "Follow-up", note: "Scheduled in this prototype.", done: false },
    ],
    bp: [
      { date: "20 Nov 2026", reading: "122/80 mmHg" },
      { date: "08 Dec 2026", reading: "124/82 mmHg" },
    ],
    referrals: [{ to: "District hospital", reason: "Awaiting a clinician appointment", status: "Awaiting clinician review" }],
  },
  {
    id: "shapla",
    name: "Shapla Khatun",
    age: "23 years",
    area: "Ward 9 · Mohammadpur",
    week: "20 weeks",
    edd: "28 Apr 2027",
    nextVisit: "Tomorrow · 11:00 AM",
    phone: "+880 1700-110003",
    consent: "Fictional consent recorded for this demonstration profile",
    visits: [
      { date: "28 Oct 2026", label: "Booking visit", note: "Sample intake completed.", done: true },
      { date: "15 Dec 2026", label: "Next antenatal visit", note: "Planned sample visit.", done: false },
    ],
    bp: [{ date: "28 Oct 2026", reading: "110/70 mmHg" }],
    referrals: [],
  },
];
