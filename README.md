# Neshan Negar — Trademark & IP Services

Bilingual Persian/English static frontend with a separately deployable backend.

## Hosting plan
- Frontend: GitHub Pages.
- Backend: included here, but **not executable on GitHub Pages**. GitHub Pages serves static files only.
- Until the API is deployed to an Ubuntu laptop or VPS, the request form stays in demo mode and does not store or submit customer data.

## Frontend
Run locally: `python3 -m http.server 8000`, then open `http://localhost:8000`.
Deploy the repository root through GitHub **Settings → Pages → Deploy from a branch → main → /(root)**.

## Backend
See `backend/README.md` for local setup, PostgreSQL, Docker and deployment.
Do not collect sensitive documents until HTTPS, staff authentication, access controls, privacy terms and secure backups are implemented.
