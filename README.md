# Gnana Anu Abishek — Full Stack Developer Portfolio

A React + Vite portfolio in `frontend/` with a separate Express/Mongoose API in `backend/`. The Projects section uses local frontend data and images, so it works without the backend. Validated contact submissions are still saved through the API.

## Requirements

- Node.js 18+
- MongoDB (local or hosted)

## Run locally

1. Install frontend dependencies:

   ```sh
   cd frontend
   npm install
   ```

2. Configure and start the API:

   ```sh
   cd backend
   npm install
   copy .env.example .env
   npm run dev
   ```

   Set `MONGODB_URI` in `backend/.env`. On first startup, the API seed projects are inserted if the projects collection is empty. The frontend project cards do not read from MongoDB.

3. In a separate terminal, start the frontend:

   ```sh
   cd frontend
   npm run dev
   ```

   Vite proxies `/api` requests to `http://localhost:5000`. Set `VITE_API_URL` in `frontend/.env` only when the API is hosted on another origin. Set `VITE_RESUME_URL` to configure the resume download; by default the file is expected at `frontend/public/resume.pdf`.

## API

- `GET /api/health` — API health check
- `GET /api/projects` — list projects
- `GET /api/projects/:id` — get a project by MongoDB ID
- `POST /api/contact` — save `{ "name", "email", "message" }`
- `GET /api/contact` — list messages; requires `x-admin-key` matching `ADMIN_API_KEY`

Copy `backend/.env.example` to `backend/.env` and set a long, private `ADMIN_API_KEY`. Contact messages are never exposed without it. Do not commit `.env` files.

## Personalize

Update frontend project cards in `frontend/src/data/projects.js` and add or replace their images in `frontend/public/projects/`. Update `backend/seedProjects.js` separately if you also want the same projects available through the API. Update the social and email links in `frontend/src/components/Hero.jsx` and `frontend/src/components/Footer.jsx`. Add a resume PDF at `frontend/public/resume.pdf` or configure `VITE_RESUME_URL`.
