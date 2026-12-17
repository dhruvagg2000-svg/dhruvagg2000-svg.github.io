# Dhruv Aggarwal portfolio

A React, Vite, TypeScript and Three.js portfolio. The production build pre-renders the home page and loads the 3D scene on supported devices.

## Local development

Use Node.js 24 and npm 11.

```sh
npm ci
npm run check
npm run build
npm start
```

Open http://localhost:3000. For live frontend updates, leave the Node server running and launch `npm run dev` in a second terminal. The development server proxies contact submissions to Express.

## GitHub Pages

In **Settings → Pages**, select **GitHub Actions** as the source. The included workflow deploys on every push to `main` and can be run manually. It derives the asset base path and canonical URL from GitHub Pages and publishes the contents of `dist`. Node.js 24 and `npm ci` build from the committed lockfile.

GitHub Pages serves static files. The published contact form opens an email draft in the visitor's email app. Email, telephone, LinkedIn and WhatsApp links remain available. A free-tier forms service can restore in-page submission and notifications, and a Cloudflare Worker with D1 can provide a custom submission API and database under its free-tier limits.

## Express hosting

For a server deployment, set `SITE_URL` to its HTTPS origin. The Express contact API validates submissions, applies request limits and stores messages in SQLite. Set `CONTACT_DB_PATH` for persistent storage and use `npm run inbox` to read it locally. Optional email alerts require `SMTP_URL`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`. Keep credentials in environment variables or a private `.env` file.
