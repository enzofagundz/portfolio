# Enzo Fagundes — Portfolio

This portfolio uses Nuxt 4 and npm. Use Node.js `^22.22.3 || ^24.15.0 || >=26`.

```sh
npm ci
npm run dev
```

The development server runs at `http://localhost:3000`. To build and preview it:

```sh
npm run build
npm run preview
```

## Vercel configuration

Deploy as a Nuxt server application, not a static export. Set these environment variables in the Vercel environments you use (or in an untracked `.env` for local development):

| Variable | Example placeholder | When used |
| --- | --- | --- |
| `NUXT_DASHBOARD_USERNAME` | `example-user` | Server runtime; required to access `/dashboard` |
| `NUXT_DASHBOARD_PASSWORD` | `replace-with-a-unique-password` | Server runtime; required to access `/dashboard` |
| `VITE_FORMSQUASH_KEY` | `example-form-key` | Build time; public Formsquash form key for the contact page |

The dashboard rejects requests unless both credentials are configured. Serve it over HTTPS in deployed environments; Basic Auth does not encrypt credentials.

The previous dashboard credentials were committed to Git. Treat them as exposed, rotate them anywhere they were used, and do not reuse them here.
