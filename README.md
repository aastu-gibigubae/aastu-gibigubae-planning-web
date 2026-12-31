# gibi-planning-web
Frontend of the AASTU Gibi Gubae Planning and Reporting System (React, TypeScript, Vite).

## Setup
    npm install
    cp .env.example .env

`.env.example` defaults to the local mock API:

- Mock API (Prism): `VITE_API_URL=http://localhost:4010`
- Real backend: `VITE_API_URL=http://localhost:8000/api/v1`

## Run
    npm run mock    # terminal 1: mock API from openapi.yaml (port 4010)
    npm run dev     # terminal 2: web app (http://localhost:5173)

## API contract
- `openapi.yaml` is the contract copy used by this repo.
- Regenerate TypeScript API types after contract changes:

      npm run types

- The API client is in `src/api/client.ts` (typed `openapi-fetch` client, auth token handling, configurable `VITE_API_URL`).

## First tasks
1. Sign-in page and token handling.
2. Ethiopian date input and conversion, with tests.
3. Weekly plan screen, then permissions page, approval and DOCX export.

See `docs/WORKING_AGREEMENT.md`.
