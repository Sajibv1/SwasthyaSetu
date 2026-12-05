# SwasthyaSetu

SwasthyaSetu is a frontend prototype for a connected healthcare experience. It brings patient, doctor, pharmacy, community health worker, and administration workflows together in one responsive web application.

## Prototype scope

This project is for demonstration only. It has no authentication or backend, and its sample records, measurements, pharmacy listings, orders, and analytics are fictional. Interactions are client-side prototypes and may reset when the page is reloaded or left.

The prescription interface does not interpret uploaded documents, and the health assistant uses prepared general-information responses rather than an AI model. The application is not medical advice or a clinical decision-support tool. Do not enter real patient information or use it to make healthcare decisions.

## Workspaces

| Workspace | Example features |
| --- | --- |
| Patient | Prescriptions, medication routines, pharmacy search, health records, and a scripted health assistant |
| Doctor | Appointment scheduling and patient-record workflows |
| Pharmacy | Inventory, order management, and sample demand insights |
| Health worker | Maternal-care visit schedules and follow-ups |
| Admin | User, pharmacy, and platform overview screens |

Some interface controls support English and Bengali.

## Getting started

### Requirements

- Node.js
- npm

### Install and run

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js, usually [http://localhost:3000](http://localhost:3000). Use **Sign in** to choose a demo workspace; no account or password is required.

Keep the development server running in the terminal while using the app.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve a production build. |

## Routes

| Route | Screen |
| --- | --- |
| `/` | Public landing page |
| `/signin` | Demo workspace selector |
| `/patient/dashboard` | Patient overview |
| `/patient/prescriptions` | Prescription studio |
| `/patient/medications` | Medication schedule |
| `/patient/pharmacies` | Pharmacy finder |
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

## Troubleshooting

If the browser shows **ERR_CONNECTION_REFUSED**, the local development server is not running or is no longer reachable. Start it again with `npm run dev` and open the URL printed in the terminal. If port 3000 is already occupied, Next.js may select another port.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS
- Recharts
- Lucide React

## Project structure

```text
src/
├── app/           # Routes, root layout, and global styles
├── components/    # Workspace and shared UI
├── data/          # Fictional prototype data
├── store/         # Client-side state
└── types/         # Shared TypeScript types
```
