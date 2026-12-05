# SwasthyaSetu

**Connected healthcare, designed around people and communities.**

SwasthyaSetu is a frontend prototype that brings patient, clinician, pharmacy, community health worker, and administrative workflows into one healthcare experience.

> **Prototype notice:** This project is frontend-only. Some screens use fictional patient, medication, pharmacy, order, and analytics data. Patient records and appointments entered in the doctor workspace are held in page memory only and are lost when you leave the page or reload. The application has no authentication or backend, does not process real prescriptions, and does not provide clinical decision support. Do not enter real patient information or use this prototype to make healthcare decisions.

## Features

- **Patient workspace:** Health and medication views, pharmacy search, and a general health assistant interface.
- **Doctor workspace:** Appointment scheduling and patient record entry.
- **Pharmacy workspace:** Inventory, order management, and demand-insight views.
- **Community health workspace:** Maternal-care visit and follow-up views.
- **Admin workspace:** Platform overview and management views.
- Responsive layouts and English/Bengali navigation controls.

## Getting started

### Requirements

- Node.js and npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Select **Sign in** to choose a workspace; no account or password is required.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build. |
| `npm run start` | Start the production server after building. |

## Workspaces

| Route | Workspace |
| --- | --- |
| `/` | Public landing page |
| `/signin` | Workspace selector |
| `/patient/dashboard` | Patient overview |
| `/patient/prescriptions` | Prescription interface |
| `/patient/medications` | Medication list |
| `/patient/pharmacies` | Pharmacy search |
| `/patient/assistant` | Health assistant |
| `/patient/health` | Health records |
| `/doctor/dashboard` | Doctor overview |
| `/doctor/patients` | Patient records |
| `/doctor/appointments` | Appointments |
| `/pharmacy/dashboard` | Pharmacy overview |
| `/pharmacy/inventory` | Inventory |
| `/pharmacy/orders` | Orders |
| `/pharmacy/analytics` | Demand insights |
| `/health-worker/maternal` | Maternal care |
| `/admin/dashboard` | Administration overview |
| `/admin/users` | User management |
| `/admin/pharmacies` | Pharmacy management |
| `/admin/analytics` | Platform analytics |

## Technology

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS
- Recharts for data visualizations
- Lucide React for icons

## Project structure

```text
src/
├── app/           # Routes, root layout, and global styles
├── components/    # Workspace and shared UI components
├── data/          # Local prototype data
├── store/         # Client-side state
└── types/         # Shared TypeScript types
```
