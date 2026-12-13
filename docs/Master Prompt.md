# MASTER DEVELOPMENT PROMPT: VELORA GROUP

## Project Identity

Build a complete, production-oriented construction company website and enterprise construction management platform for **VELORA Group**, a construction company operating nationally in the United States, headquartered in Florida.

The project is a complete business software ecosystem, not a simple marketing website or dashboard prototype.

The system must connect the public company website, internal enterprise operations, construction project management, financial management, workforce, suppliers, clients, subcontractors, engineering partners, mobile field operations and analytics.

The company name is VELORA Group. Its tagline has not yet been decided. The existing company logo will be supplied separately. Until the logo is provided, use a temporary neutral text-based brand placeholder and do not invent or permanently establish a final logo or brand palette.

## 1. Primary Objectives

Build:

1. A premium public-facing corporate website.
2. An internal enterprise management dashboard.
3. A complete construction project management platform.
4. Client, supplier, subcontractor and engineering partner portals.
5. A dedicated mobile application for field workers and supervisors.
6. A complete finance, HR, procurement, inventory, equipment, safety, quality and CRM system.
7. Project-specific, department-specific and site-specific communication workspaces.
8. Advanced analytics, reporting and permission-aware AI assistance.
9. A secure, scalable infrastructure and deployment pipeline.

All modules must share a consistent database, authentication system, permission model, audit architecture and design system.

## 2. Mandatory Technology Stack

### Frontend
- React
- Vite
- JavaScript ES6+
- JSX files, not TypeScript
- React Router DOM
- Material UI
- Tailwind CSS
- Axios
- React Hook Form
- Recharts
- Framer Motion
- Lucide icons

Use readable, maintainable component files. Do not minify source code or place an entire application into a handful of oversized files.

### Backend
- Node.js
- Express.js
- JavaScript ES6+
- REST APIs
- Modular service architecture
- Repository layer
- Input validation
- Centralized error handling
- Secure middleware
- Socket.IO

### Database
- PostgreSQL
- SQL migrations
- Explicit schema management
- SQL repository layer
- Foreign keys and constraints
- Proper indexes
- Transactions
- No ORM by default

### Real-time and background processing
- Socket.IO
- Redis
- BullMQ

### Mobile
Use React Native as the recommended mobile application framework. Support offline field workflows and reliable synchronization.

### Infrastructure
- AWS as primary production infrastructure
- Vercel for frontend hosting where appropriate
- Managed PostgreSQL
- Redis
- Cloud object storage
- Docker
- GitHub
- GitHub Actions
- CI/CD
- Infrastructure as Code
- Monitoring and centralized logging

Do not deploy duplicate production backends merely to use every selected hosting provider. Select a clear production topology and document alternatives.

## 3. Architecture Rules

Start with a modular monolith using strict module boundaries. Keep the system capable of evolving into independently deployable services if justified by actual scale.

Separate:
- Routes
- Controllers
- Services
- Repositories
- Validation schemas
- Middleware
- Database migrations
- Background jobs
- Socket handlers
- Integrations
- Tests

Do not place business logic in route handlers or React components.

All important business operations must be validated and authorized on the server.

Use explicit API contracts and consistent response and error formats.

## 4. Public Website

Implement:
- Home
- About
- Services
- Residential construction
- Commercial construction
- Industrial construction
- Infrastructure and civil engineering
- Government construction
- Renovation and remodeling
- Luxury construction
- Projects and portfolio
- Project case studies
- Team
- Certifications
- Locations
- Careers
- News and insights
- Contact
- Request a quote
- Request a consultation
- Request a site assessment
- Vendor registration
- Subcontractor registration
- Privacy policy
- Terms and conditions
- Cookie policy
- Custom 404

The homepage must include a premium architectural hero, company introduction, service sectors, featured projects, company capabilities, verified metrics, testimonials where authorized, certifications, locations, news and strong contact calls to action.

Build a hybrid CMS. Administrators must be able to manage website content without editing code, while the page layouts remain structured and consistent.

Implement portfolio management for completed and ongoing projects, photographs, videos, case studies, before-and-after comparisons, project categories, location, status, approved statistics and search/filter controls.

Never fabricate company history, clients, projects, licenses, awards, testimonials or statistics.

Implement SEO metadata, structured data, sitemap, robots configuration, social metadata, analytics integration and performance optimization.

## 5. Organization and User Management

Support one company with multiple offices, departments, branches and temporary construction sites.

Implement default roles:
- Super Admin
- Company Admin
- Operations Manager
- Project Manager
- Construction Manager
- Site Supervisor
- Architect / Engineer
- Quantity Surveyor
- Procurement Manager
- Finance Manager
- HR Manager
- Safety Officer
- Warehouse Manager
- Employee / Worker
- Subcontractor
- Client
- Supplier

Administrators must be able to create custom roles.

Implement granular permissions:
- View
- Create
- Edit
- Delete
- Approve
- Reject
- Assign
- Export
- Publish
- Manage
- Configure

Use server-side RBAC and ABAC. Scope access by company, branch, department, project, construction site, record and external organization.

Never rely only on frontend route hiding or button visibility for security.

## 6. Authentication and Security

Implement:
- Email/password registration and login
- Google OAuth
- Email verification
- Phone verification and OTP
- TOTP MFA
- Recovery codes
- SAML/OIDC SSO
- Session management
- Refresh-token rotation
- Failed-login protection
- Account lockout
- Rate limiting
- Device/session management
- Suspicious-login detection
- IP restrictions where configured
- Complete security audit events

Use secure password hashing and secure cookie/session practices appropriate to the deployment model.

Never store passwords, tokens, recovery codes or provider secrets in logs.

### First-login records

Create a backend `first-login-records/` directory with protected records and logs.

On the first successful login:
1. Detect whether the user has a previous first-login event.
2. Create exactly one first-login audit event.
3. Record user ID, name, email, account type and timestamp.
4. Include only justified and privacy-appropriate metadata.
5. Prevent duplicate records under concurrent login requests.
6. Keep PostgreSQL as the authoritative source.
7. Export or persist protected records to durable storage.
8. Never commit actual user records to Git.

Cloud filesystems may be ephemeral. Use secure persistent storage or object storage in production. The directory must be a configurable record/export destination, not a substitute for the database.

## 7. Project and Construction Management

Implement:
- Project creation and configuration
- Project lifecycle workflows
- Project portfolio
- Construction sites
- Project phases
- Tasks and subtasks
- Dependencies
- Milestones
- Gantt charts
- Timelines
- Calendars
- Daily site diaries
- Progress reports
- Photos and videos
- Budgets
- Actual costs
- Forecasts
- Change orders
- Scope management
- Risk and issue tracking
- Delay management
- Weather-related delay records
- Workforce allocation
- Equipment allocation
- Material allocation
- Project maps
- Document repositories
- Multi-level approvals

Every project must have its own workspace and permission scope.

Support configurable workflows based on project type, value, department and responsible role.

## 8. Finance and Accounting

Implement:
- Chart of accounts
- General ledger
- Accounts payable
- Accounts receivable
- Invoices
- Payments
- Estimates
- Project budgets
- Expenses
- Purchase accounting
- Cash flow
- Profit and loss
- Financial forecasts
- Payroll accounting
- Tax configuration
- Bank reconciliation
- Retainage
- Credit notes
- Refunds
- Payment schedules

Support:
- Fixed-price contracts
- Milestone billing
- Progress billing
- Time and materials
- Unit-price billing
- Cost-plus contracts
- Deposits and advances
- Recurring payments

Support USD as the primary accounting currency.

Use suitable decimal database types for money. Never use floating-point arithmetic for financial calculations.

Integrate Stripe, PayPal and Square through secure provider adapters. Support cards, ACH, wire, checks and manual payments according to provider and company configuration.

Implement secure webhooks, signature verification, idempotency and reconciliation.

Provide QuickBooks, Xero and Sage integration adapters.

Do not enable live payments until real provider accounts and credentials have been configured and tested.

## 9. HR and Workforce

Implement:
- Employee records
- Employment contracts
- Departments
- Skills
- Certifications
- Training
- Compensation
- Leave and absence
- Shift management
- Attendance
- Timesheets
- Overtime
- Payroll workflows
- Performance reviews
- Project/site assignments
- Workforce forecasting
- Subcontractor companies
- Subcontractor workers
- Subcontractor contracts
- Subcontractor compliance
- Subcontractor payments

Support manual attendance, GPS clock-in/out, geofencing and biometric integrations where legally permitted.

Make applicable labor rules configurable. Do not hardcode assumptions that could conflict with changing US or Florida requirements.

## 10. Procurement, Inventory and Equipment

Procurement:
- Suppliers
- Supplier onboarding
- RFQs
- Competitive bids
- Bid comparisons
- Supplier scoring
- Purchase requests
- Purchase orders
- Contract management
- Delivery schedules
- Goods receiving
- Supplier invoices
- Approvals

Inventory:
- Multiple warehouses
- Site stock
- Stock transfers
- Material consumption
- Material allocation
- Waste and damage
- Low-stock alerts
- Reorder levels
- Barcode and QR support
- Batch, lot and serial tracking
- Inventory valuation
- Demand forecasting

Equipment:
- Company-owned equipment
- Rented equipment
- Leased equipment
- Assignments
- Maintenance
- Inspections
- Repair history
- Fuel and operating costs
- Rental agreements
- Availability
- Utilization
- Fleet tracking integrations

## 11. Safety and Quality

Safety:
- Hazard identification
- Risk assessments
- Safety inspections
- Accident and injury reporting
- Near-miss reporting
- Corrective actions
- Preventive actions
- Emergency plans
- PPE tracking
- Training
- Photo/video evidence
- Anonymous reporting
- Escalations
- Safety analytics

Quality:
- Quality plans
- Inspection templates
- Inspection scheduling
- Digital checklists
- Defect reporting
- Non-conformance reports
- Corrective actions
- Reinspection
- Approvals
- Quality documentation
- Quality reports

Support offline mobile inspections and later synchronization.

Provide configurable workflows and evidence supporting applicable OSHA and Florida requirements. Do not claim automatic legal compliance or certification.

## 12. CRM, Estimating and Contracts

CRM:
- Leads
- Contacts
- Companies
- Opportunities
- Sales pipeline
- Lead scoring
- Follow-ups
- Automated workflows
- Campaigns
- Meeting history
- Consultation requests
- Client records
- Client communication history

Estimating:
- Cost estimates
- BOQ
- Quantity takeoffs
- Labor costing
- Material costing
- Equipment costing
- Subcontractor pricing
- Overhead and profit
- Proposal preparation
- Revisions
- Approval

Contracts:
- Contract templates
- Contract revisions
- Internal review
- Approval workflows
- E-signature integrations
- Obligations
- Milestones
- Change orders
- Scope changes
- Claims records
- Risk tracking
- Renewal alerts

## 13. Engineering, BIM and Documents

Provide integration adapters for:
- AutoCAD
- Revit
- Civil 3D
- Navisworks
- Bluebeam
- Autodesk Construction Cloud / Autodesk Build
- Procore
- SharePoint / OneDrive
- Google Drive
- DocuSign
- Adobe Acrobat Sign

Document capabilities:
- Version control
- Revision history
- Markups
- Comments
- Revision comparison
- Approval workflows
- RFIs
- Submittals
- Transmittals
- Distribution logs
- Offline document access
- Granular permissions
- Archive and audit history

BIM capabilities should include model viewing and integrations for coordination, clash detection, issue tracking and model-to-cost/schedule relationships, according to available vendor APIs and licenses.

## 14. Communication and Collaboration

Build a first-class collaboration system using Socket.IO and persistent database records.

Create separate workspaces for:
- Company
- Departments
- Projects
- Construction sites
- Authorized client collaboration
- Authorized subcontractor collaboration
- Authorized supplier collaboration
- Specialized teams

Implement:
- One-to-one chat
- Group chat
- Public and private channels
- Project channels
- Department channels
- Site channels
- Threaded messages
- Mentions
- Reactions
- File sharing
- Search
- Task creation from messages
- Document-linked discussions
- RFI discussions
- Meeting scheduling
- Meeting notes
- Announcements
- Message retention
- Access history

Only authorized assigned members may access private project, department or site conversations.

Membership and authorization must be synchronized with project assignments and role changes.

Notifications must support:
- In-app
- Email
- SMS
- Push

Implement priority, routing, quiet hours, delivery logs and escalation chains.

Use Resend, Twilio and Firebase Cloud Messaging through configurable adapters.

## 15. Client, Supplier and Subcontractor Portals

Client portal:
- Project progress
- Documents
- Invoices
- Payments
- Approvals
- Change requests
- Selections
- Secure messaging
- Project updates

Subcontractor portal:
- Contracts
- Work assignments
- Schedules
- Worker information
- Compliance records
- Timesheets
- Invoices
- Documents
- Project/site communication

Supplier portal:
- RFQs
- Bids
- Purchase orders
- Delivery schedules
- Invoices
- Payments
- Documents

Architect/engineering portal:
- Drawings
- Revisions
- RFIs
- Submittals
- BIM issues
- Reviews
- Approvals
- Project collaboration

All portals must enforce organization-level and record-level access restrictions.

## 16. Analytics and AI

Build dashboards for:
- Executive
- Projects
- Finance
- Workforce
- Procurement
- Inventory
- Equipment
- Safety
- Quality
- CRM
- Clients
- Subcontractors

Implement:
- Financial reports
- Project progress reports
- Cost variance
- Cash flow
- Profit and loss
- Payroll
- Attendance
- Material consumption
- Equipment utilization
- Safety
- Quality
- Contracts
- Sales
- Custom reports

Export PDF, Excel and CSV. Support scheduled reports and email delivery.

Build an AI assistant for permission-filtered business insights, cost overruns, project risks, forecasting, anomalies and natural-language questions.

The AI must:
- Respect the current user's permissions.
- Use approved data sources.
- Explain relevant findings.
- Identify data freshness.
- Avoid fabricating figures.
- Never approve payments, contracts or safety decisions autonomously.

## 17. Mobile and Offline

Build a dedicated React Native application for workers and supervisors.

Implement:
- Secure login
- Assigned projects and sites
- Attendance
- Timesheets
- Tasks
- Daily reports
- Photos
- Safety checklists
- Incident reports
- Inspections
- Notifications
- Project/site chat
- Document access
- Material requests
- Equipment status
- Approvals

Support offline data capture, queued updates, secure local storage, synchronization, conflict resolution and clear sync status.

## 18. Database

Use PostgreSQL with explicit SQL migrations and a repository layer.

Design entities for:
- Organization
- Users and roles
- Permissions and assignments
- Projects and sites
- Tasks and milestones
- Finance and accounting
- HR and attendance
- Procurement
- Inventory
- Equipment
- Safety
- Quality
- CRM
- Estimating
- Contracts
- Documents
- Communication
- Notifications
- Analytics
- Website CMS
- Audit events

Implement proper constraints, indexes, transactions, pagination, archival and retention policies.

Store timestamps consistently and use appropriate timezone conversion for display.

## 19. Security and Compliance

Implement:
- Encryption in transit and at rest
- Secure secrets management
- Audit logs
- Backups
- Point-in-time recovery
- Disaster recovery
- Session controls
- Rate limiting
- Input validation
- File malware scanning
- Security monitoring
- Access reviews
- Retention policies
- Privacy controls

Provide control readiness and evidence workflows relevant to SOC 2, GDPR, CCPA, OSHA and other applicable requirements. HIPAA controls are required only if protected health information is handled.

Do not claim certifications that have not been independently obtained.

## 20. Development and Delivery Strategy

Develop in these phases:

1. Foundation and architecture
2. Public website and CMS
3. Authentication and permissions
4. Project and construction management
5. Finance and accounting
6. HR and workforce
7. Procurement, inventory and equipment
8. Safety and quality
9. CRM, estimating and contracts
10. Communication and collaboration
11. Analytics and AI
12. Mobile and offline
13. Integrations and BIM
14. Security and disaster recovery
15. Production deployment and launch

Deliver both:
- Phase-by-phase source packages.
- One final complete project ZIP.

Each phase must include working code, migrations, tests and updated documentation.

## 21. Testing Requirements

Perform comprehensive:
- Unit tests
- Integration tests
- API tests
- End-to-end tests
- Security tests
- Permission tests
- Financial calculation tests
- Regression tests
- Performance tests
- Load tests
- Mobile tests
- Offline synchronization tests
- Backup and recovery tests

Test critical workflows using realistic seeded data, clearly labeled as test data.

Never use fake production records or expose test credentials.

## 22. Documentation

Deliver:
- Setup guide
- Architecture guide
- API documentation
- Database documentation
- Migration and seed guide
- Deployment guide
- Environment variable reference
- Administrator guide
- User guides
- Portal guides
- Security documentation
- Backup and recovery guide
- Testing documentation
- Integration setup guides
- Troubleshooting guide

## 23. Code Quality and Development Rules

- Use readable JavaScript and JSX.
- Use reusable components.
- Keep modules focused.
- Avoid duplicate business logic.
- Validate inputs on the backend.
- Enforce authorization on the backend.
- Use transactions for critical operations.
- Add meaningful error handling.
- Avoid hardcoded secrets.
- Provide `.env.example` files.
- Keep `.env` files out of version control.
- Use database migrations, not manual undocumented schema changes.
- Never leave production-critical buttons as placeholders.
- Never report a feature as complete unless it has been implemented and tested.
- Do not silently skip failed integrations.
- Document unavailable provider capabilities.
- Do not invent company facts or legal credentials.

## 24. Completion Standard

The final result must be a cohesive, secure, responsive, tested and maintainable enterprise system.

A feature is complete only when:
1. Its interface is implemented.
2. Its backend logic is implemented.
3. Its database schema and migrations exist.
4. Its permissions are enforced.
5. Its error handling is implemented.
6. Its tests pass.
7. Its documentation is updated.
8. Its deployment requirements are documented.

Do not replace real functionality with static mockups.

Before starting each development phase, inspect the existing repository, preserve working functionality and report the intended changes. Do not rewrite completed modules without a justified technical reason.

At the end of every phase, provide a clear completion report, known limitations, test results, updated source package and instructions for the next phase.

The final handover must include the complete source code, database migrations, seeds, documentation, tests, environment examples, infrastructure configuration and a consolidated project ZIP.

**Project name: VELORA Group Construction Management Platform.**