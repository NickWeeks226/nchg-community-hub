# NCHG Community Hub

The NCHG website: Ti64 feedstock qualification, powder recovery and scrap brokering.

## Local development

Requires Node.js and npm.

```sh
# Clone the repository
git clone https://github.com/NickWeeks226/nchg-community-hub.git
cd nchg-community-hub

# Install dependencies
npm install

# Start the dev server (http://localhost:8080)
npm run dev
```

Other scripts:

- `npm run build`: production build into `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: run ESLint

## Tech stack

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

It's a static site with no backend: enquiries go by email (`mailto:` links), so `npm run build` produces a `dist/` folder that any static host can serve.

## Deployment

The site is hosted on IONOS web hosting. Every push to `main` runs the
**Deploy to IONOS** GitHub Action (`.github/workflows/deploy.yml`), which builds
the site and uploads `dist/` to the server over SFTP, then checks the live site.
You can also run it by hand from the repository's **Actions** tab.

The workflow needs the `IONOS_SFTP_HOST`, `IONOS_SFTP_USER` and
`IONOS_SFTP_PASSWORD` repository secrets, and optionally an `IONOS_REMOTE_DIR`
variable (defaults to `/nchg`). `public/.htaccess` handles HTTPS, page routing
and caching on the server.
