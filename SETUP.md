# Syskode Project Hub v5 — Supabase Setup

This version includes live PostgreSQL persistence, private file storage, employee login management, granular roles/permissions, infrastructure CRUD, project status history, real meeting-link workflows, credential-vault permissions, delete controls, and responsive mobile layouts.

## 1. Environment variables

Create `.env` in the project root:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY

# SERVER ONLY — never add VITE_ to this variable
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY

# Optional
GEMINI_API_KEY=YOUR_GEMINI_KEY
```

`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are browser-safe client configuration. `SUPABASE_SERVICE_ROLE_KEY` is a privileged server secret. Never place it in React code, commit it to Git, or expose it using a `VITE_` variable.

The service-role key is required for **Settings → Employees & Permissions** so an authorized Admin/Management user can create, update, reset passwords, deactivate, and delete Supabase Auth accounts.

## 2. Run database migrations

Open Supabase → your project → **SQL Editor** and run these files in order:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_complete_backend.sql`
3. `supabase/migrations/003_employees_permissions_crud.sql`
4. `supabase/migrations/004_project_completion_validation.sql`
5. `supabase/migrations/005_project_status_meetings_vault.sql`

### If you already ran 001 and 002

Run only:

1. `003_employees_permissions_crud.sql`
2. `004_project_completion_validation.sql`
3. `005_project_status_meetings_vault.sql`

Migration 003 adds employee metadata, granular permissions, protected employee management, and permission-aware RLS. Migration 004 validates project completion as 0–100. Migration 005 adds free-text project status, project status history, and meeting client-email metadata.

## 3. Existing Admin account

Your existing Admin user remains valid. Ensure its profile is active and Admin:

```sql
UPDATE public.profiles
SET role = 'Admin', status = 'Active'
WHERE email = 'admin@syskode.com';
```

Use your actual Admin email if it is different.

## 4. Employee creation — no verification email

Log in as Admin and open:

**Settings → Employees & Permissions**

Create employees with name, email, temporary password, role, department, job title, employee code, phone, Active/Inactive status, and individual permissions.

The Node Admin API creates the Supabase Auth account with `email_confirm: true`, so employees can log in immediately without clicking a verification email.

## 5. Roles and permissions

System roles:

- Admin
- Management
- Sales
- Project Manager
- Developer
- QA

Individual permissions cover Leads, Meetings, Proposals/Pricing, Projects, Tasks, QA, Infrastructure, Team/RACI, Credentials, Reports, Activity, Settings, and Employee Administration.

Admin always has full access. Other users can inherit role defaults or receive customized permissions.

## 6. Credential Vault security

**Admin can always view the Credential Vault.**

For every other employee, access is controlled by:

- `view_credentials`
- `manage_credentials`
- `delete_credentials`

The Project Workspace hides the Credential Vault tab when the user has no view permission, and Supabase RLS protects the `credentials` table as well.

Passwords are stored in the existing `password_secret` database field. For production systems containing highly sensitive third-party credentials, consider adding application-level encryption or a dedicated secrets manager before storing real production secrets.

## 7. Infrastructure

Infrastructure is available globally and inside each project:

**Projects → open project → Infrastructure & Repos**

Supported records:

- Domains
- Hosting accounts
- SSL certificates
- Git repositories
- Deployments

Each record is linked to a real project UUID and respects infrastructure view/manage/delete permissions.

## 8. Project status and status history

Every project has:

- Workflow stage: Planning, Requirements, UI/UX, Development, Internal Testing, Client UAT, Changes, Deployment, Support, Completed, On Hold
- Manual free-text project status/current update
- Manual completion percentage 0–100
- Status history showing previous/current stage, manual status, completion, person who changed it, and timestamp

Every status/progress save creates a `project_status_logs` record.

## 9. Meetings

For online meetings you can:

1. Click **Create a real Google Meet** to open Google Meet.
2. Create the room there.
3. Paste the real Meet/Teams/Zoom join URL into the meeting form.
4. Save the meeting.
5. Use **Join Real Meeting** from the Meetings module.
6. Use **Add to Google Calendar** to open a prefilled Calendar event containing the meeting details, join URL, and client email when available.

Automatic Google Meet creation inside the app requires a separate Google OAuth/Calendar API integration. This package does not expose fake Meet URLs or require Google secrets in the frontend.

## 10. Delete behavior

Permission-controlled delete controls are included across major operational records, including Leads, Projects, Meetings, Proposals, pricing, vendors, Tasks, QA test cases, team allocations, RACI rows, Credentials, Infrastructure records, comments/activity, and employee accounts.

Deleting a Project also removes its linked project records through PostgreSQL cascades where configured, including its status history.

## 11. Mobile responsiveness and form visibility

The application shell, mobile sidebar drawer, cards, tabs, forms, modals, tables, Infrastructure screens, Employee/Permissions screen, and action controls are responsive for mobile widths.

Form controls on white surfaces are forced to use readable dark text, labels, placeholders, and select options.

## 12. Install and run

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## 13. Production deployment

Server environment variables:

```text
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
```

Frontend environment variables:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.
