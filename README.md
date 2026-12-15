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
