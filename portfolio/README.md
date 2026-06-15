# Kodera Infotech Portfolio

A full-stack portfolio built with **React** (frontend) + **Node.js/Express** (backend).

## Project Structure

```
portfolio/
├── client/          # React frontend
│   ├── public/
│   └── src/
│       ├── components/   # Navbar, Hero, Courses, WhyUs, Stats, Contact, Footer
│       ├── api.js        # Axios API calls
│       ├── App.jsx
│       └── index.css
└── server/          # Express backend
    ├── index.js
    ├── .env.example
    └── package.json
```

## Quick Start

### 1. Start the Backend

```bash
cd server
npm install
cp .env.example .env      # edit PORT / SMTP settings if needed
npm run dev               # nodemon (or: npm start)
# Server runs on http://localhost:5000
```

### 2. Start the Frontend

```bash
cd client
npm install
npm start
# App opens on http://localhost:3000
```

> The `"proxy": "http://localhost:5000"` in `client/package.json` forwards `/api/*`
> calls to the Express server — no extra config needed in development.

---

## API Endpoints

| Method | Path              | Description                    |
|--------|-------------------|--------------------------------|
| GET    | /api/portfolio    | Full portfolio data            |
| GET    | /api/courses      | All courses                    |
| GET    | /api/courses/:id  | Single course by ID            |
| POST   | /api/contact      | Submit enquiry (rate-limited)  |
| GET    | /api/health       | Health check                   |

---

## Email Notifications (Optional)

Fill in `SMTP_USER` and `SMTP_PASS` in `server/.env` to receive email alerts on contact form submissions. Uses a Gmail App Password.

## Production Deployment

- **Frontend:** `cd client && npm run build` → deploy `build/` to Netlify / Vercel / S3
- **Backend:** Deploy `server/` to Render / Railway / EC2; set `CLIENT_URL` env var

---

## Customisation

All content (courses, stats, features) lives in the `portfolioData` object at the top of `server/index.js` — edit it freely. To add a database later, swap the static object for MongoDB/Mongoose calls.
