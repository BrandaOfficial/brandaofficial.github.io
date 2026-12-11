# Backend API

Portable API service for the website. It is independent of the static frontend and can later run on the old Ubuntu laptop or a VPS.

## Stack
- Node.js 22 + TypeScript
- Fastify HTTP API
- PostgreSQL database
- Docker Compose deployment
- Versioned API: `/api/v1`

## GitHub Pages limitation
GitHub Pages serves static files only. It cannot run Node.js, Fastify, PostgreSQL or Docker. The backend source can live in the same GitHub repository, but it will not be running while only GitHub Pages is hosting the site. Until an API host is deployed, the form stays in demo mode and does not store submissions.

## Local setup
Install Node.js 22+, npm and Docker Desktop (or PostgreSQL 17).
```bash
cd backend
cp .env.example .env
```
Change `POSTGRES_PASSWORD` in `.env` to a strong random password. Then:
```bash
docker compose up -d db
npm install
npm run db:migrate
npm run dev
```
API: `http://localhost:4000`; health check: `http://localhost:4000/health`.

Test:
```bash
curl -X POST http://localhost:4000/api/v1/requests \
-H "Content-Type: application/json" \
-d '{"name":"Test Customer","phone":"+989121234567","email":"test@example.com","category":"search","subject":"Initial trademark name review","details":"I would like to ask about an initial review of a proposed trademark name.","consent":true}'
```
A successful response includes a reference code such as `NN-1A2B3C4D`.

## Docker deployment
Create `backend/.env` with:
```env
POSTGRES_PASSWORD=replace-with-a-long-random-password
CORS_ORIGINS=https://YOUR-USERNAME.github.io
```
Then run:
```bash
docker compose up -d --build
```
The API binds to `127.0.0.1:4000` on the host. Configure Nginx or Caddy as a reverse proxy and enable HTTPS before public exposure.

## Connect the frontend later
Edit `js/config.js`:
```js
window.SITE_CONFIG = { apiBaseUrl: "https://api.example.com" };
```
Set `CORS_ORIGINS` to the exact origin, such as `https://YOUR-USERNAME.github.io` (no repository path).

## API
`POST /api/v1/requests`
JSON fields: `name`, `phone`, optional `email`, `category`, `subject`, `details`, `consent:true`.
Categories: `search`, `registration`, `classification`, `objection`, `renewal`, `other`.
- 201: stored, with `data.referenceCode`
- 400: validation error
- 429: rate limited
- 503: temporary database error

There is no public read/list endpoint for customer requests. Do not expose customer records without authenticated staff accounts and role-based authorization.

## Production checklist
Before collecting real customer data: HTTPS, strong secrets, restricted CORS, staff authentication, role-based access, audit logs, tested encrypted backups, retention/deletion rules, privacy notice and monitoring. Do not collect identity documents until private file storage and access controls exist.

Authentication/admin dashboard, file uploads, payments, notifications and per-topic forums are future modules, not included in this initial API.
