# Syskode Project Hub v5

Internal lead-to-project delivery platform for Syskode Technologies W.L.L., built with React + Vite + TypeScript, Express, Supabase PostgreSQL/Auth/Storage, and optional Gemini AI features.

## Major modules

- Dashboard
- Leads and follow-ups
- Meetings and MoM
- Proposals and pricing
- Lead → Project conversion
- Projects with manual status, progress and status history
- Tasks
- QA / Test Cases
- Employees, roles and granular permissions
- Project team and RACI matrix
- Credential Vault
- Infrastructure: Domains, Hosting, SSL, Git, Deployments
- Audit activity and notifications
- Company settings

## v5 additions

- Full Infrastructure CRUD globally and inside projects
- Employee creation with immediate-confirmed Supabase Auth accounts (no verification email)
- Granular role/permission administration
- Delete controls across major operational records
- Credential Vault visible only to Admin or users with credential access permissions
- Manual project stage + free-text project status
- Persistent project status history/log
- Manual project completion 0–100%
- Real meeting-link workflow with Google Meet creation shortcut
- Prefilled Google Calendar event action for saved meetings
- Mobile-responsive navigation, cards, forms, tables and modals
- High-contrast black form text/labels on white form controls

## Setup

See **SETUP.md**. If your Supabase project already has migrations `001` and `002`, run `003`, `004`, and `005` in order before starting this version.

## Run

```bash
npm install
npm run dev
```

Default local URL:

```text
http://localhost:3000
```
