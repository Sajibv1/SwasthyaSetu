# SwasthyaSetu

A frontend-only healthcare platform prototype for the Aethermind 2026 Round 1 presentation. The application uses fictional sample data and local interactions; it does not connect to a backend, interpret prescriptions, or provide medical advice.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to validate the project.

## Sample routes

- `/` — Public product landing page
- `/signin` — Choose a role-based sample workspace
- `/patient/dashboard`, `/patient/prescriptions`, `/patient/medications`, `/patient/pharmacies`, `/patient/assistant`, `/patient/health`
- `/pharmacy/dashboard`, `/pharmacy/inventory`, `/pharmacy/orders`, `/pharmacy/analytics`
- `/doctor/dashboard`, `/doctor/patients`, `/doctor/appointments`
- `/health-worker/maternal`
- `/admin/dashboard`

Prescription scanning is a simulated interface: uploaded files are previewed locally, and sample extraction fields are fictional. Pharmacy stock, health measurements, patient records, analytics, and order details are mock data only.
