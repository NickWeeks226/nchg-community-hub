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
