# Shellter

React, TypeScript, Vite, and Tailwind CSS frontend foundation.

## Development

Run `npm run dev` to start the site and its API at one address.

Accounts live in Supabase. Put your project's values in `.env.local`, which is never committed, then restart:

```
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable key>
```

Use the publishable key only. Never put the secret or `service_role` key in a name that starts with `VITE_`: those end up in the public site.
In Supabase, under Authentication, URL Configuration, add `http://localhost:5173/**` and your live address to the redirect URLs.

## Production

The two `VITE_` values must be set while `npm run build` runs. Then `npm start` (Node 24 or newer) serves `dist/` and the API over `PORT` (3000 by default).
Set `TRUST_PROXY=1` when a host's proxy sits in front, so the log shows real addresses.

## Checks

Run `npm test` for the API tests.

Run `npm run build` for a production build and TypeScript checks.
Run `npm run lint` for lint checks.
