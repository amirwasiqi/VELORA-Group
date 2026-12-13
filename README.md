# VELORA Group Construction Management Platform

**Phases 1 & 2 completed: Foundation + Public Website & CMS**

Production-oriented construction company website and enterprise construction management platform for VELORA Group (headquartered in Florida, operating nationally in the United States).

## Current Status

| Phase | Name | Status |
|-------|------|--------|
| 1 | Foundation and architecture | Complete |
| 2 | Public website and CMS | Complete (public API + frontend) |
| 3–15 | Remaining modules | Not started |

## Stack

- **Frontend:** React 18, Vite, JavaScript (JSX), Material UI, Tailwind CSS, React Router, Axios, React Hook Form, Framer Motion, Lucide icons
- **Backend:** Node.js, Express, JavaScript (ESM), PostgreSQL (raw SQL, no ORM), Redis-ready, Socket.IO-ready
- **Architecture:** Modular monolith with clear boundaries (routes → controllers → services → repositories)

## Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL 14+
- Redis (optional for Phase 1–2)

### Database

```bash
# Create user and database (example)
createuser -P velora
createdb -O velora velora_group
```

Copy `backend/.env.example` to `backend/.env` and set credentials.

### Install & Run

```bash
# From project root
npm install

# Backend
cd backend
npm install
npm run migrate
npm run seed
npm run dev          # http://localhost:4000

# Frontend (new terminal)
cd frontend
npm install
npm run dev          # http://localhost:5173
```

### Default Admin (seeded)

- Email: `admin@veloragroup.com`
- Password: `VeloraAdmin2026!`

**Change this password immediately in any non-local environment.**

## Phase 1 Deliverables

- Monorepo structure (backend + frontend workspaces)
- Express app with security middleware (Helmet, CORS, rate limiting, cookies)
- PostgreSQL connection pool, transactions helper, query wrapper
- Structured logging (Winston)
- Centralized error handling and consistent API response format
- Health & version endpoints
- SQL migration system (`schema_migrations` table)
- Foundation schema: organizations, branches, users, roles, permissions, audit_logs, first_login_records
- Seed data for organization, roles, admin user

## Phase 2 Deliverables

### Backend (Website CMS API)

- `website_pages`, `website_projects`, `website_services`, `website_team`, `website_articles`, `website_leads`, `website_settings`
- Public endpoints under `/api/v1/website/*`
  - Home aggregate, settings, pages, services, projects, team, articles
  - Lead form submission (contact, quote, consultation, site assessment, etc.)
- Repository → Service → Controller layering
- Sample services, placeholder projects (clearly marked as illustrative), pages and settings seeded

### Frontend (Public Website)

- Premium responsive layout (Navbar + Footer)
- Pages: Home, About, Services list, Projects portfolio, Contact / Quote forms, legal placeholders, 404
- Material UI + Tailwind hybrid styling
- Framer Motion subtle animations
- API integration with loading and error states
- Temporary text-based brand mark (logo image to be supplied later)
- No fabricated company history, awards, licenses or real project statistics

## API Health Check

```bash
curl http://localhost:4000/api/v1/health
curl http://localhost:4000/api/v1/website/home
```

## Project Structure (abbreviated)

```
velora-group/
├── backend/
│   ├── migrations/
│   ├── scripts/          # migrate.js, seed.js
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── modules/website/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── docs/
├── package.json
└── README.md
```

## Testing Notes (Phases 1–2)

After `npm run migrate` and `npm run seed`:

1. Health endpoint returns database connectivity.
2. `/api/v1/website/home` returns services + featured projects + settings.
3. Lead submission via `POST /api/v1/website/leads` creates a row in `website_leads`.
4. Frontend loads Home, Services, Projects and Contact without console errors when API is running.
5. Form validation rejects missing name/email.

Automated Jest/supertest suite will be expanded in later phases; foundation test scripts are present.

## Logo

Until an official logo asset is provided, the site uses a neutral “V” mark and text treatment. Do not invent a permanent logo or brand palette.

## Next Phase

**Phase 3 – Authentication and permissions**

- Full email/password + Google OAuth
- MFA (TOTP), recovery codes
- Session/refresh token management
- RBAC enforcement middleware
- First-login record pipeline

---

**Project name:** VELORA Group Construction Management Platform  
**Version:** 0.1.0 (Phases 1–2)
