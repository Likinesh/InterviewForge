<p align="center">
  <img src="https://img.shields.io/badge/InterviewForge-AI%20Interview%20Prep-ff2d78?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZjJkNzgiIHN0cm9rZS13aWR0aD0iMiI+PHBhdGggZD0iTTEyIDJsMi40IDcuNEgyMmwtNi4yIDQuNSAyLjQgNy40TDEyIDE3bC02LjIgNC4zIDIuNC03LjRMMiA5LjRoNy42eiIvPjwvc3ZnPg==&logoColor=white" alt="InterviewForge">
</p>

<h1 align="center">InterviewForge</h1>

<p align="center">
  <strong>AI-powered interview preparation platform that analyzes your resume against job descriptions and generates personalized interview strategies.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.2-61dafb?style=flat-square&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Express-5.2-000000?style=flat-square&logo=express" alt="Express">
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47a248?style=flat-square&logo=mongodb" alt="MongoDB">
  <img src="https://img.shields.io/badge/Gemini-3_Flash-4285f4?style=flat-square&logo=google" alt="Gemini">
  <img src="https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/Vite-7.3-646cff?style=flat-square&logo=vite" alt="Vite">
</p>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Admin Dashboard](#admin-dashboard)
- [Rate Limiting & Cost Controls](#rate-limiting--cost-controls)
- [Error Monitoring & Analytics](#error-monitoring--analytics)
- [Deployment](#deployment)
- [Security](#security)
- [Roadmap](#roadmap)
- [License](#license)

---

## Overview

InterviewForge is a full-stack SaaS platform that leverages Google's Gemini AI to help job seekers prepare for interviews. Users upload their resume (PDF) or write a self-description, paste a job description, and receive a comprehensive interview strategy within seconds — including a match score, tailored questions, skill gap analysis, and a day-by-day preparation plan.

The platform also includes an AI resume fixer that rewrites resumes for ATS optimization, a PDF resume generator, progress tracking over time, and a full admin dashboard for platform oversight.

---

## Features

### Core AI Engine

| Feature                  | Description                                                                                                                                                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **AI Interview Report**  | Analyzes resume vs. job description and generates a structured report with match score (0–100), technical questions, behavioral questions, skill gaps, and a multi-day preparation plan |
| **Resume Fixer AI**      | Rewrites the candidate's resume to maximize ATS compatibility and address identified skill gaps — without fabricating experience                                                        |
| **Resume PDF Generator** | Generates a professionally formatted, ATS-friendly PDF resume via Puppeteer HTML-to-PDF pipeline                                                                                        |
| **Match Score**          | Strict 0–100 scoring of how well the candidate's profile matches the target role's requirements                                                                                         |

### User Features

| Feature                     | Description                                                                                         |
| --------------------------- | --------------------------------------------------------------------------------------------------- |
| **User Authentication**     | Register, login, logout with JWT tokens stored in httpOnly cookies and token blacklisting on logout |
| **User Profile & Settings** | Save default resume text and self-description for reuse across reports; change password             |
| **Interactive Onboarding**  | First-time users are guided through the platform with an interactive tour (react-joyride)           |
| **Bookmark Questions**      | Save/unsave individual technical and behavioral questions with optimistic UI updates                |
| **Progress Dashboard**      | Visualize match score trends over time with a color-coded bar chart on the home page                |

### Platform Operations

| Feature                 | Description                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------- |
| **Admin Dashboard**     | 5-tab admin panel: Overview stats, user management, report feed, error logs, request analytics      |
| **Role-Based Access**   | `user` and `admin` roles with middleware-level route protection                                     |
| **Rate Limiting**       | 3-tier rate limiting: general API (100/15min), auth brute-force (10/15min), AI cost control (10/hr) |
| **Error Monitoring**    | Global error handler persists all errors to MongoDB with 30-day TTL auto-cleanup                    |
| **Request Logging**     | Every API request is logged (method, path, status, response time, user) for analytics               |
| **Health Check**        | `GET /api/health` returns server status, uptime, and database connection state                      |
| **Public Landing Page** | Marketing page with hero, features, how-it-works, pricing, and CTA sections                         |

---

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                     CLIENT (React)                  │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐  │
│  │ Landing │ │   Auth   │ │Interview │ │ Admin  │  │
│  │  Page   │ │ (Login/  │ │ (Home/   │ │ Dash-  │  │
│  │         │ │ Register)│ │ Report)  │ │ board  │  │
│  └─────────┘ └──────────┘ └──────────┘ └────────┘  │
│       │            │            │            │      │
│  ┌──────────────────────────────────────────────┐   │
│  │       Axios API Layer (withCredentials)      │   │
│  └──────────────────────────────────────────────┘   │
└───────────────────────┬─────────────────────────────┘
                        │ HTTP + Cookies
┌───────────────────────┴─────────────────────────────┐
│                    SERVER (Express)                  │
│  ┌──────────────────────────────────────────────┐   │
│  │              Middleware Pipeline             │   │
│  │  CORS → JSON → Cookie → RateLimit → Logger   │   │
│  └──────────────────────────────────────────────┘   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │   Auth   │ │Interview │ │  Admin   │            │
│  │  Routes  │ │  Routes  │ │  Routes  │            │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘            │
│       │            │            │                   │
│  ┌────┴────┐ ┌─────┴────┐ ┌────┴─────┐             │
│  │  Auth   │ │Interview │ │  Admin   │             │
│  │ Ctrl    │ │  Ctrl    │ │  Ctrl    │             │
│  └─────────┘ └────┬─────┘ └──────────┘             │
│                    │                                │
│  ┌─────────────────┴──────────────────────────┐     │
│  │          AI Service (Gemini 3 Flash)        │     │
│  │  • generateInterviewReport()                │     │
│  │  • fixResumeAi()                            │     │
│  │  • generateResumePdf() (Puppeteer)          │     │
│  └────────────────────────────────────────────┘     │
│  ┌──────────────────────────────────────────────┐   │
│  │            Global Error Handler              │   │
│  └──────────────────────────────────────────────┘   │
└───────────────────────┬─────────────────────────────┘
                        │
┌───────────────────────┴─────────────────────────────┐
│               MongoDB Atlas (Cloud)                  │
│  Collections:                                        │
│  • users           (auth, roles, profiles)           │
│  • interviewreports (reports, questions, scores)     │
│  • blacklisttokens  (TTL: 24h)                       │
│  • requestlogs      (TTL: 30 days)                   │
│  • errorlogs        (TTL: 30 days)                   │
└──────────────────────────────────────────────────────┘
```

---

## Tech Stack

### Frontend

| Technology      | Version | Purpose                                   |
| --------------- | ------- | ----------------------------------------- |
| React           | 19.2    | UI framework                              |
| React Router    | 7.13    | Client-side routing (data router)         |
| Vite            | 7.3     | Build tool & dev server                   |
| Sass (SCSS)     | 1.97    | Styling (dark theme, glassmorphism)       |
| Axios           | 1.13    | HTTP client with cookie credentials       |
| react-hot-toast | 2.6     | Toast notifications                       |
| react-joyride   | 3.0     | Interactive onboarding tours              |
| react-markdown  | 10.1    | Markdown rendering (AI-generated content) |

### Backend

| Technology         | Version | Purpose                         |
| ------------------ | ------- | ------------------------------- |
| Node.js            | 20+     | Runtime                         |
| Express            | 5.2     | Web framework                   |
| Mongoose           | 9.2     | MongoDB ODM                     |
| @google/genai      | 1.42    | Gemini AI SDK                   |
| jsonwebtoken       | 9.0     | JWT authentication              |
| bcryptjs           | 3.0     | Password hashing                |
| express-rate-limit | 8.4     | API rate limiting               |
| multer             | 2.0     | File upload (resume PDF)        |
| pdf-parse          | 2.4     | PDF text extraction             |
| puppeteer          | 24.37   | HTML → PDF conversion           |
| zod                | 3.25    | Schema validation (AI response) |
| zod-to-json-schema | 3.25    | Zod → JSON Schema for Gemini    |
| cookie-parser      | 1.4     | Cookie parsing middleware       |
| cors               | 2.8     | Cross-origin resource sharing   |
| dotenv             | 17.3    | Environment variable management |

### Infrastructure

| Technology    | Purpose          |
| ------------- | ---------------- |
| MongoDB Atlas | Cloud database   |
| Vercel        | Frontend hosting |
| Render        | Backend hosting  |

---

## Project Structure

```
InterviewForge/
├── client/                          # React frontend
│   ├── public/
│   ├── src/
│   │   ├── App.jsx                  # Root component (providers + router)
│   │   ├── app.routes.jsx           # Route definitions
│   │   ├── main.jsx                 # Entry point
│   │   ├── style.scss               # Global styles
│   │   ├── config/
│   │   │   └── api.js               # Centralized API base URL
│   │   ├── components/
│   │   │   ├── Loader.jsx           # Shared loading spinner
│   │   │   └── loader.scss
│   │   ├── hooks/
│   │   │   └── useAnalytics.js      # Client-side analytics tracking
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── auth.context.jsx # Auth state provider
│   │   │   │   ├── auth.form.scss   # Auth form styles
│   │   │   │   ├── components/
│   │   │   │   │   └── ProtectedRoute.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useAuth.js   # Auth hook (login, logout, register)
│   │   │   │   ├── pages/
│   │   │   │   │   ├── Login.jsx
│   │   │   │   │   ├── Register.jsx
│   │   │   │   │   └── Settings.jsx # Profile & password management
│   │   │   │   └── services/
│   │   │   │       └── auth.api.js  # Auth API calls
│   │   │   ├── interview/
│   │   │   │   ├── interview.context.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useInterview.js
│   │   │   │   ├── pages/
│   │   │   │   │   ├── Home.jsx     # Dashboard + report generator
│   │   │   │   │   └── Interview.jsx # Full report view
│   │   │   │   ├── services/
│   │   │   │   │   └── interview.api.js
│   │   │   │   └── style/
│   │   │   │       ├── home.scss
│   │   │   │       └── interview.scss
│   │   │   ├── admin/
│   │   │   │   ├── components/
│   │   │   │   │   └── AdminRoute.jsx # Admin route guard
│   │   │   │   ├── pages/
│   │   │   │   │   └── AdminDashboard.jsx
│   │   │   │   ├── services/
│   │   │   │   │   └── admin.api.js
│   │   │   │   └── style/
│   │   │   │       └── admin.scss
│   │   │   └── landing/
│   │   │       ├── pages/
│   │   │       │   └── Landing.jsx  # Public marketing page
│   │   │       └── style/
│   │   │           └── landing.scss
│   │   └── style/
│   ├── vercel.json                  # Vercel SPA rewrites
│   └── package.json
│
├── server/                          # Express backend
│   ├── server.js                    # Entry point (dotenv + listen)
│   ├── .env                         # Environment variables (gitignored)
│   ├── .env.example                 # Template for new developers
│   ├── .gitignore
│   ├── package.json
│   └── src/
│       ├── app.js                   # Express app (middleware + routes)
│       ├── config/
│       │   └── db.js                # MongoDB connection (pooling, reconnect)
│       ├── controllers/
│       │   ├── auth.controller.js   # Register, login, logout, profile, password
│       │   ├── interview.controller.js # Report generation, PDF, bookmarks, trends
│       │   └── admin.controller.js  # Stats, users, reports, errors, analytics
│       ├── middleware/
│       │   ├── auth.middleware.js    # JWT verification + blacklist check
│       │   ├── admin.middleware.js   # Admin role check
│       │   ├── file.middleware.js    # Multer file upload config
│       │   ├── rateLimiter.js       # 3-tier rate limiting
│       │   ├── requestLogger.js     # Request logging to MongoDB
│       │   └── errorHandler.js      # Global async error handler
│       ├── models/
│       │   ├── user.model.js        # User schema (roles, profile)
│       │   ├── interviewReport.model.js # Report schema (questions, scores)
│       │   ├── token_blacklist.model.js # Blacklisted JWTs (24h TTL)
│       │   ├── requestLog.model.js  # API request logs (30-day TTL)
│       │   └── errorLog.model.js    # Error logs (30-day TTL)
│       ├── routes/
│       │   ├── auth.routes.js       # /api/auth/*
│       │   ├── interview.routes.js  # /api/interview/*
│       │   └── admin.routes.js      # /api/admin/*
│       ├── services/
│       │   └── ai.service.js        # Gemini API integration (report, resume, PDF)
│       └── scripts/
│           └── seedAdmin.js         # Admin user seeding script
│
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 20.x
- **npm** ≥ 10.x
- **MongoDB Atlas** account (or local MongoDB instance)
- **Google AI Studio** API key ([Get one here](https://aistudio.google.com/apikey))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/interviewforge.git
cd interviewforge

# 2. Install server dependencies
cd server
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env with your actual credentials (see Environment Variables section)

# 4. Seed the admin user
npm run seed:admin

# 5. Install client dependencies
cd ../client
npm install
```

### Running Locally

```bash
# Terminal 1: Start the backend server
cd server
npm run dev
# → Server runs on http://localhost:3000

# Terminal 2: Start the frontend dev server
cd client
npm run dev
# → Client runs on http://localhost:5173
```

Visit `http://localhost:5173` to see the landing page. Click **Get Started Free** to create an account.

---

## Environment Variables

### Server (`server/.env`)

| Variable               | Required | Description                               | Example                                        |
| ---------------------- | -------- | ----------------------------------------- | ---------------------------------------------- |
| `MONGO_URI`            | ✅       | MongoDB Atlas connection string           | `mongodb+srv://user:pass@cluster.mongodb.net/` |
| `JWT_SECRET`           | ✅       | Secret key for JWT signing (min 32 chars) | `your_random_secret_key_here`                  |
| `GOOGLE_GENAI_API_KEY` | ✅       | Google Gemini API key                     | `AIzaSy...`                                    |
| `NODE_ENV`             | ❌       | Environment mode                          | `development` or `production`                  |
| `PORT`                 | ❌       | Server port (default: 3000)               | `3000`                                         |
| `CLIENT_URL`           | ❌       | Production client URL for CORS            | `https://interviewforge.vercel.app`            |
| `ADMIN_SEED_EMAIL`     | ❌       | Admin seed email                          | `admin@interviewforge.com`                     |
| `ADMIN_SEED_PASSWORD`  | ❌       | Admin seed password                       | `changeme123`                                  |

### Client (set in Vercel dashboard or `.env.local`)

| Variable       | Required | Description                                       | Example                                   |
| -------------- | -------- | ------------------------------------------------- | ----------------------------------------- |
| `VITE_API_URL` | ❌       | Backend URL (defaults to `http://localhost:3000`) | `https://interviewforge-api.onrender.com` |

---

## API Reference

### Authentication — `/api/auth`

| Method | Endpoint               | Auth | Rate Limit | Description                              |
| ------ | ---------------------- | ---- | ---------- | ---------------------------------------- |
| `POST` | `/register`            | ❌   | 10/15min   | Register a new user                      |
| `POST` | `/login`               | ❌   | 10/15min   | Login with email + password              |
| `GET`  | `/logout`              | ❌   | —          | Logout (clears cookie, blacklists token) |
| `GET`  | `/get-me`              | 🔒   | —          | Get current user details                 |
| `PUT`  | `/profile`             | 🔒   | —          | Update default resume/self-description   |
| `PUT`  | `/password`            | 🔒   | —          | Change password                          |
| `PUT`  | `/complete-onboarding` | 🔒   | —          | Mark onboarding as completed             |

### Interview Reports — `/api/interview`

| Method | Endpoint                             | Auth | Rate Limit | Description                                                   |
| ------ | ------------------------------------ | ---- | ---------- | ------------------------------------------------------------- |
| `POST` | `/`                                  | 🔒   | 10/hr (AI) | Generate interview report (multipart: resume PDF + form data) |
| `GET`  | `/`                                  | 🔒   | —          | Get all reports for current user                              |
| `GET`  | `/report/:id`                        | 🔒   | —          | Get specific report by ID                                     |
| `POST` | `/resume/pdf/:id`                    | 🔒   | —          | Generate tailored resume PDF                                  |
| `POST` | `/resume/fix/:id`                    | 🔒   | 10/hr (AI) | Fix/tailor resume using AI                                    |
| `PUT`  | `/report/:id/question/:qid/bookmark` | 🔒   | —          | Toggle question bookmark                                      |
| `GET`  | `/trends`                            | 🔒   | —          | Get match score trends (last 10 days)                         |

### Admin — `/api/admin`

> All admin routes require authentication + `admin` role.

| Method   | Endpoint                 | Description                                                |
| -------- | ------------------------ | ---------------------------------------------------------- |
| `GET`    | `/stats`                 | Platform statistics (users, reports, scores, daily trends) |
| `GET`    | `/users?page=1&limit=20` | Paginated user list with report counts                     |
| `GET`    | `/reports?limit=20`      | Recent reports across all users                            |
| `DELETE` | `/users/:userId`         | Delete user and all their data                             |
| `GET`    | `/errors?limit=50`       | Error logs                                                 |
| `GET`    | `/analytics`             | Request analytics (top endpoints, traffic by hour)         |

### System

| Method | Endpoint      | Auth | Description                             |
| ------ | ------------- | ---- | --------------------------------------- |
| `GET`  | `/api/health` | ❌   | Health check (status, uptime, DB state) |

---

## Admin Dashboard

The admin dashboard is accessible at `/admin` and requires an admin account.

### Seeding an Admin User

```bash
cd server
npm run seed:admin
```

This reads `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` from `.env`. If the user already exists, it will be promoted to admin.

### Dashboard Tabs

| Tab           | Content                                                                                            |
| ------------- | -------------------------------------------------------------------------------------------------- |
| **Overview**  | Stat cards (total users, reports, avg score, today's activity) + 14-day report generation chart    |
| **Users**     | Paginated user table with username, email, role badges, report count, join date, and delete action |
| **Reports**   | Recent reports across all users with match score color coding (green ≥80, yellow ≥60, red <60)     |
| **Errors**    | Error log viewer with status codes, HTTP methods, paths, timestamps, and error messages            |
| **Analytics** | Top 10 most-hit endpoints with avg response times + hourly traffic bar chart (last 24h)            |

---

## Rate Limiting & Cost Controls

InterviewForge uses a 3-tier rate limiting strategy to balance user experience with cost control:

| Limiter           | Scope  | Limit        | Window     | Applied To                            |
| ----------------- | ------ | ------------ | ---------- | ------------------------------------- |
| **API General**   | Per IP | 100 requests | 15 minutes | All `/api/*` routes                   |
| **Auth**          | Per IP | 10 requests  | 15 minutes | `POST /login`, `POST /register`       |
| **AI Generation** | Per IP | 10 requests  | 1 hour     | `POST /interview`, `POST /resume/fix` |

Rate limit headers are included in responses:

- `RateLimit-Limit` — Maximum requests allowed
- `RateLimit-Remaining` — Requests remaining in current window
- `RateLimit-Reset` — Time when the window resets

When a limit is exceeded, the server responds with `429 Too Many Requests` and a descriptive message.

---

## Error Monitoring & Analytics

### Server-Side

- **Request Logger**: Every API request is logged to the `requestlogs` collection with method, path, status code, response time (ms), user ID, IP, and user agent. Logs are auto-deleted after 30 days via MongoDB TTL index.
- **Error Handler**: Unhandled errors are caught by the global error handler, persisted to the `errorlogs` collection, and returned as structured JSON. Stack traces are only included in `development` mode.
- **Health Check**: `GET /api/health` returns real-time server status including uptime and database connectivity.

### Client-Side

- **Page View Tracking**: The `useAnalytics` hook tracks page views on every route change.
- **Event Tracking**: Components can call `trackEvent(name, metadata)` to log custom events. Events are stored in `sessionStorage` for debugging (last 50 events).

---

## Deployment

### Frontend → Vercel

1. Push to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Set the **root directory** to `client`
4. Set the **framework preset** to Vite
5. Add environment variable:
   ```
   VITE_API_URL=https://your-render-app.onrender.com
   ```
6. Deploy

The `vercel.json` file handles SPA routing by rewriting all paths to `index.html`.

### Backend → Render

1. Create a **Web Service** on [Render](https://render.com)
2. Set the **root directory** to `server`
3. Set the **build command** to `npm install`
4. Set the **start command** to `npm start`
5. Add environment variables:
   ```
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret
   GOOGLE_GENAI_API_KEY=your_gemini_api_key
   NODE_ENV=production
   CLIENT_URL=https://your-vercel-app.vercel.app
   ```
6. After first deploy, open the **Shell** tab and run:
   ```bash
   npm run seed:admin
   ```

> **Note**: Puppeteer requires Chromium. On Render, you may need to add the `puppeteer` buildpack or use `puppeteer-core` with a pre-installed Chromium path.

---

## Security

### Implemented

- ✅ Password hashing with bcrypt (10 salt rounds)
- ✅ JWT authentication with httpOnly cookies
- ✅ Token blacklisting on logout with TTL cleanup
- ✅ Role-based access control (user/admin)
- ✅ Rate limiting (3 tiers)
- ✅ CORS with explicit origin allowlist
- ✅ Environment variables for all secrets (`.env` is gitignored)

### Recommended Before Production

- ⬜ Add `secure: true` and `sameSite: 'none'` cookie flags for HTTPS
- ⬜ Implement input sanitization with `express-validator`
- ⬜ Add CSRF protection
- ⬜ Set up Content Security Policy headers
- ⬜ Rotate all secrets that may have been committed to git history

---

## Roadmap

- [ ] **Stripe Integration** — Payment processing for Pro tier
- [ ] **Email Verification** — Verify user emails on registration
- [ ] **Forgot Password** — Password reset flow via email
- [ ] **Mock Interview AI** — Real-time AI-powered mock interview chat
- [ ] **Team/Enterprise** — Multi-user organizations
- [ ] **Tests** — Unit (Jest), Integration (Supertest), E2E (Playwright)
- [ ] **CI/CD** — GitHub Actions pipeline
- [ ] **Docker** — Containerized deployment
- [ ] **SEO** — Meta tags, OG images, sitemap

---

## Scripts Reference

### Server

```bash
npm run dev          # Start dev server with nodemon (auto-restart)
npm start            # Start production server
npm run seed:admin   # Seed/promote the admin user
```

### Client

```bash
npm run dev          # Start Vite dev server with HMR
npm run build        # Production build
npm run preview      # Preview production build locally
npm run lint         # Run ESLint
```

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the ISC License. See the `LICENSE` file for details.

---

<p align="center">
  Built with ❤️ for ambitious job seekers
</p>
