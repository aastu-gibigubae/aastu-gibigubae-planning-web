# Working agreement

## The contract
`gibi-planning-api/openapi.yaml` is the source of truth. The web repo keeps a copy in `openapi.yaml`.

1. Change the contract first, in a pull request reviewed by one backend and one frontend developer.
2. Copy it to the web repo and run `npm run types`.
3. Then write the code.

## Conventions
- Base path `/api/v1`, JSON, camelCase.
- `Authorization: Bearer <token>` on everything except sign-in.
- Dates are Gregorian `YYYY-MM-DD`; the web converts to and from the Ethiopian calendar. `year` is the Ethiopian year.
- Errors are `{code, message}`: 401 not signed in, 403 no permission, 404 not found, 409 conflict, 422 invalid input.
- Nothing is permanently deleted.

## Git
Branch from `main` as `feature/<name>`, open a pull request, get one review.

## Still open
- Exact SSO response format (`app/sso.py`).
- Report endpoints, delegation and DOCX field layouts, waiting for the report formats. They are not in the contract yet.
