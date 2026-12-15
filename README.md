# Sri Agathiya Siva Nadi — website

React (Vite) + Node/Express + MongoDB.

```
nadi1/
├─ frontend/   React + Vite single-page app (src/, index.html)
├─ backend/    Express API + Mongoose models (index.js, models/, seed.js)
└─ package.json  root scripts
```

## Run
```
npm run install:all
npm run dev        # API on :5000, site on http://localhost:5173
```
Production: `npm run build && npm start` (Express serves `frontend/dist` on :5000).

Config lives in `backend/.env` (`MONGODB_URI`, `PORT`). It is git-ignored; see `backend/.env.example`.

## API
- `GET /api/health`
- `GET /api/testimonials`
- `POST /api/enquiries` — saves the contact form (`enquiries` collection)

The contact form saves to MongoDB (best effort) and then redirects to WhatsApp with a pre-filled message.
The floating WhatsApp button and every "Ask on WhatsApp" link open a pre-filled "I came across your website…" message.

## Deploy on Render
The app runs as a single Node web service: Express serves the built React site and the `/api` routes.

1. Push this repo to GitHub.
2. In Render: **New → Blueprint**, pick the repo (it reads `render.yaml`).
3. When asked, set the secret `MONGODB_URI` (for example `mongodb+srv://<user>:<password>@<cluster>/nadi`).
4. In MongoDB Atlas → **Network Access**, allow Render to connect (add `0.0.0.0/0`, or Render's outbound IPs).
5. Open the service URL. `/api/health` should return `{"ok":true,"db":true}`.

Build: `npm run build:prod` · Start: `npm start` · Health check: `/api/health`.
Add your custom domain under the service's **Settings → Custom Domains**; Render issues HTTPS automatically.
Free-tier services sleep after inactivity, so the first visit can take ~30–60 seconds; use a paid plan to avoid that.
