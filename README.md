# ChainFlow — Blockchain Supply Chain Management

A blockchain-powered supply chain workspace for transparent product tracking, secure custody transfers, shipment monitoring, and QR-based product authenticity verification.

ChainFlow can run against a real backend, and it falls back to a local demo database when the API is unreachable so the full experience stays explorable offline.

## Features

- **Product registry** — create, edit, and search products with generated QR codes.
- **Public verification** — scan or open a verification link to check a product's authenticity and custody history.
- **Shipment tracking** — follow consignments through created, dispatched, in-transit, arrived, and delivered stages.
- **Inventory & facilities** — manage warehouses, distributors, stock levels, and inventory movements.
- **Ownership transfers** — record and review custody handoffs between supply-chain actors.
- **Blockchain ledger** — browse transactions, inspect transaction details, and verify on-chain records.
- **Analytics** — dashboards for product, shipment, and inventory health.
- **Role-based access** — admin, manufacturer, distributor, warehouse manager, retailer, and customer views.
- **Polished UI** — responsive layouts, dark/light themes, motion, and accessible Radix-based components.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Routing | React Router |
| Styling | Tailwind CSS v4, Radix UI primitives, Lucide icons |
| Data & charts | Axios, Recharts |
| Motion | Motion, GSAP, Lenis |
| QR | qrcode.react, jsQR |
| Quality | oxlint, TypeScript |

## Getting started

**Prerequisites:** Node.js 20+ and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, copy the environment file with:

```powershell
Copy-Item .env.example .env
```

The app starts at `http://localhost:5173`.

> A backend is optional for local exploration. If the configured API is unreachable, services fall back to the seeded demo database stored in `localStorage`. Demo records are clearly labelled in the UI.

## Demo accounts

When the API is unavailable, these accounts work with **any password**:

| Role | Email |
| --- | --- |
| Admin | `admin@supplychain.com` |
| Manufacturer | `manufacturer@supplychain.com` |

You can also register a new account from the sign-up page.

## Environment variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL for the REST API | `/api` |
| `VITE_BLOCKCHAIN_RPC_URL` | JSON-RPC endpoint for the blockchain node | `http://localhost:8545` |
| `VITE_CONTRACT_ADDRESS` | Deployed supply-chain contract address | — |
| `VITE_JWT_SECRET` | JWT signing secret (server-side use only) | — |
| `VITE_APP_NAME` | Application name | `SupplyChain` |
| `VITE_APP_VERSION` | Displayed application version | `1.0.0` |

Never commit a populated `.env` file; only `.env.example` is tracked.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run oxlint |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
src/
├── components/     # UI primitives, shared components, and feature widgets
├── context/        # Authentication context/provider
├── data/           # Demo database and seed data
├── hooks/          # Reusable hooks (auth, API, products, local storage)
├── layouts/        # Public, auth, and dashboard shells
├── pages/          # Route-level pages grouped by feature
├── routes/         # Route table, guards, and role checks
├── services/       # API clients with demo-data fallbacks
├── types/          # Shared TypeScript models
└── utils/          # Formatting, status, and shipment helpers
```

## Data sources

Every service reports whether its data came from the live API or the local demo store. When an endpoint returns a validation error (`400`/`422`), the error is surfaced instead of being hidden behind demo data. Network failures, missing endpoints, and unavailable servers trigger the demo fallback.

## License

This project is private and not yet published under an open-source license.
