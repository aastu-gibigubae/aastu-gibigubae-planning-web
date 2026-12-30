# gibi-planning-web
Frontend of the AASTU Gibi Gubae Planning and Reporting System (React, TypeScript, Vite).

## Run
    npm install
    cp .env.example .env
    npm run types   # API types from openapi.yaml
    npm run mock    # terminal 1: fake API on port 4010
    npm run dev     # terminal 2

Using the real backend: set `VITE_API_URL=http://localhost:8000/api/v1`.

## First tasks
1. Sign-in page and token handling.
2. Ethiopian date input and conversion, with tests.
3. Weekly plan screen, then permissions page, approval and DOCX export.

See `docs/WORKING_AGREEMENT.md`.
