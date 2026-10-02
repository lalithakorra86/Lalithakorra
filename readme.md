# Portfolio Builder — Phase-Wise Development Documentation

**Project:** Portfolio Builder (Easy | 17 APIs)
**Stack:** MongoDB, Express, React, Node.js (MERN) + JWT Authentication
**Goal:** Students build a public portfolio page from their projects and skills, demonstrating public vs. private routes.

This document breaks the build into 5 phases, each with objectives, tasks, deliverables, and a checklist so progress can be tracked step by step.

---

## Phase 1 — Planning & Project Setup

### Objective
Set up the project skeleton, tooling, and database connection before writing any feature code.

### Tasks
1. Initialize two folders: `server/` (backend) and `client/` (frontend).
2. Initialize `npm` in `server/` and install core dependencies:
   `express`, `mongoose`, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv` (+ `nodemon` as dev dependency).
3. Create the base Express app (`server.js`) with a health-check route (`GET /`).
4. Set up MongoDB connection (`config/db.js`) using Mongoose, pointed at a local or Atlas cluster.
5. Create `.env` with `PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`.
6. Initialize the React app in `client/` (Vite recommended) and install `axios`, `react-router-dom`.
7. Set up folder structure for both server (`models/`, `controllers/`, `routes/`, `middleware/`) and client (`pages/`, `components/`, `api/`, `context/`).
8. Confirm backend and frontend both run locally and the frontend can hit the backend's health-check route (via proxy or CORS).

### Deliverables
- Working Express server that starts and connects to MongoDB.
- Working React dev server.
- Folder structure in place for the rest of the phases.

### Checklist
- [ ] `npm run dev` starts backend without errors
- [ ] MongoDB connection logs success
- [ ] `npm run dev` starts frontend without errors
- [ ] Frontend can successfully call the backend health-check endpoint

---

## Phase 2 — Authentication & User Model (Private vs Public Foundation)

### Objective
Build the User model and full JWT authentication flow, since every other feature depends on knowing who the logged-in user is.

### Tasks
1. Create the `User` model: `username`, `email`, `password` (hashed), `title`, `bio`, `avatar`, `socialLinks`.
2. Build `POST /api/auth/register`:
   - Validate input, check for existing username/email, hash password with bcrypt, create user, sign JWT, return token + user.
3. Build `POST /api/auth/login`:
   - Verify email exists, compare password hash, sign JWT, return token.
4. Build `GET /api/auth/me`:
   - Protected route — returns the logged-in user's profile (excluding password).
5. Build the `auth` middleware that verifies the JWT from the `Authorization: Bearer <token>` header and attaches `req.user`.
6. On the frontend: build `Register` and `Login` pages, an `AuthContext` that stores the token (localStorage) and exposes `login`, `register`, `logout`, and the current `user`.
7. Add an Axios instance that automatically attaches the JWT to every outgoing request.

### Deliverables
- Fully working register/login/me flow, testable via Postman/Thunder Client.
- Frontend can register, log in, stay logged in on refresh, and log out.

### Checklist
- [ ] Passwords are stored hashed, never in plain text
- [ ] JWT is required and validated on `/auth/me`
- [ ] Invalid/expired token returns 401
- [ ] Frontend persists login across page refresh

---

## Phase 3 — Core Resources: Projects & Skills (CRUD + Pagination)

### Objective
Implement the Project and Skill models with full CRUD, ownership rules, and pagination — the heart of the portfolio data.

### Tasks
1. Create the `Project` model: `owner`, `title`, `description`, `techStack`, `githubUrl`, `liveUrl`, `imageUrl`, `featured`.
2. Create the `Skill` model: `owner`, `name`, `category`, `level`.
3. Build Project routes:
   - `POST /api/projects` (private — create, owner = logged-in user)
   - `GET /api/projects` (public — list all, paginated via `page`/`limit`)
   - `GET /api/projects/:id` (public — single project)
   - `PUT /api/projects/:id` (private — owner-only)
   - `DELETE /api/projects/:id` (private — owner-only)
   - `GET /api/projects/featured` (public — featured only; **register this route before `/:id`** to avoid route collisions)
4. Build Skill routes (same pattern, minus `featured`):
   - `POST /api/skills`, `GET /api/skills`, `GET /api/skills/:id`, `PUT /api/skills/:id`, `DELETE /api/skills/:id`
5. Enforce ownership: on `PUT`/`DELETE`, check `resource.owner === req.user.id` before allowing the change; return 403 otherwise.
6. Add pagination response shape consistently: `{ page, totalPages, totalResults, data }`.
7. On the frontend: build `ProjectForm` and `SkillForm` components, and wire them into the (still-to-come) Dashboard.

### Deliverables
- All 10 project/skill endpoints working and tested.
- Ownership enforcement verified (a second test user cannot edit/delete another user's project or skill).

### Checklist
- [ ] Pagination works correctly with `page`/`limit` query params
- [ ] Non-owner requests to update/delete return 403
- [ ] `/projects/featured` correctly filters `featured: true`
- [ ] All fields validate required inputs (`title`, `description`, `name`)

---

## Phase 4 — Public Portfolio, Profile & Contact Form

### Objective
Assemble
1. Build `GET /api/portfolio/:username` (public):
   - Look up user by username, aggregate their projects + skills, return a combined public-safe payload (no password, no email if you want extra privacy).
2. Build `PUT /api/profile` (private):
   - Allow the logged-in user to update `title`, `bio`, `avatar`, `socialLinks` only (whitelist fields — never let arbitrary fields like `password` or `email` be updated here).
3. Create the `ContactMessage` model (`toUser`, `name`, `email`, `message`).
4. Build `POST /api/contact` (public):
   - Look up the target user by `toUsername`, store the message tied to that user's `_id`.
5. On the frontend: build the `PublicPortfolio` page (`/portfolio/:username`) rendering bio, skills, projects, and the contact form.
6. On the frontend: build the Profile section inside the Dashboard so users can edit their title/bio and see the change reflected on their public page.

### Deliverables
- A shareable public URL (`/portfolio/<username>`) that renders correctly with no login required.
- Working contact form that persists messages to MongoDB.
- Profile edits reflected immediately on the public page.

### Checklist
- [ ] Public portfolio route returns 404 for a non-existent username
- [ ] Profile update only changes whitelisted fields
- [ ] Contact message is correctly linked to the right portfolio owner
- [ ] Public page requires no JWT/login to view the public-facing side of the app: the shareable portfolio page, profile editing, and the visitor contact form.

### Tasks

---

## Phase 5 — Integration, Polish, Testing & Deployment

### Objective
Tie the frontend and backend together fully, harden the app, and prepare it for deployment/demo.

### Tasks
1. **Integration pass:** click through every user flow end-to-end (register → add skills/projects → edit profile → view public page → submit contact form as a visitor).
2. **Error handling:** confirm all routes return consistent `{ success, message }` shapes; add a central Express error handler and a frontend fallback for failed requests.
3. **Validation & security hardening:**
   - Confirm all private routes truly require a valid token.
   - Confirm ownership checks can't be bypassed by passing someone else's ID.
   - Consider basic rate limiting on `/auth` and `/contact` to prevent abuse.
4. **UI polish:** loading states, empty states ("no projects yet"), basic responsive styling.
5. **(Stretch) Testing:** add Jest + Supertest tests for at least the auth flow and one CRUD resource.
6. **(Stretch) Extras:** image upload for avatars/project screenshots (Cloudinary/S3), email notifications on new contact messages (Nodemailer), SEO meta tags per public portfolio page.
7. **Deployment:**
   - Backend: deploy to Render/Railway/Fly.io, set environment variables in the host's dashboard.
   - Frontend: deploy to Vercel/Netlify, point API base URL at the deployed backend.
   - Database: MongoDB Atlas free tier, whitelist the backend host's IP.
8. **Final demo checklist:** confirm the public portfolio URL works from a fresh incognito browser (no stored token) to prove the public/private route separation actually works.

### Deliverables
- Fully integrated, deployed application with a live public URL.
- Verified public/private route separation in production, not just locally.

### Checklist
- [ ] Full user journey works end-to-end in production
- [ ] Public portfolio viewable in incognito (no auth) mode
- [ ] Environment variables set correctly on both hosts
- [ ] No secrets committed to version control (`.env` in `.gitignore`)

---

## Phase Summary Table

| Phase | Focus | Key Endpoints Delivered |
|---|---|---|
| 1 | Setup & tooling | — |
| 2 | Auth & User model | `/auth/register`, `/auth/login`, `/auth/me` |
| 3 | Projects & Skills CRUD | `/projects/*`, `/skills/*`, `/projects/featured` |
| 4 | Public portfolio, profile, contact | `/portfolio/:username`, `/profile`, `/contact` |
| 5 | Integration, polish, deployment | All 17 endpoints verified end-to-end |

---

*This phase-wise plan is meant to be worked through sequentially — each phase builds directly on the one before it, so skipping ahead (e.g. building the public portfolio page before auth exists) will cause rework.*