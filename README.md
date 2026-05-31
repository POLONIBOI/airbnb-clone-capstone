# Airbnb Clone — Full Stack Capstone

A full stack Airbnb clone built with the MERN stack. The project is split into
three applications:

| App | Folder | Stack | Port |
|-----|--------|-------|------|
| **Backend API** | [`backend/`](backend) | Node.js, Express, MongoDB, Mongoose, JWT | 5000 |
| **Airbnb Frontend** | [`airbnb-frontend/`](airbnb-frontend) | React (Vite), React Router, Axios | 5173 |
| **Admin Dashboard** | [`admin-frontend/`](admin-frontend) | React (Vite), React Router, Axios | 5174 |

## What it does

- **Airbnb frontend** — public site with a home page, a location listing page
  with a working location filter, and a listing details page featuring an image
  gallery and a live cost calculator. Logged-in users can reserve a stay and
  view their reservations.
- **Admin dashboard** — JWT-protected dashboard where a host/admin can log in
  and create, view, update and delete property listings (full CRUD), with image
  upload support, and view reservations.
- **Backend** — REST API handling accommodations, reservations and user
  authentication with JSON Web Tokens.

## Quick start

You need **Node.js 18+** and a **MongoDB** instance (local install or a free
MongoDB Atlas cluster).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env          # edit MONGO_URI and JWT_SECRET
npm run seed                  # load sample users + listings
npm run dev                   # http://localhost:5000
```

### 2. Airbnb frontend

```bash
cd airbnb-frontend
npm install
cp .env.example .env          # VITE_API_URL=http://localhost:5000
npm run dev                   # http://localhost:5173
```

### 3. Admin dashboard

```bash
cd admin-frontend
npm install
cp .env.example .env          # VITE_API_URL=http://localhost:5000
npm run dev                   # http://localhost:5174
```

## Demo logins (after seeding)

| Role  | Username  | Password    | Use in            |
|-------|-----------|-------------|-------------------|
| user  | John Doe  | password123 | Airbnb frontend   |
| host  | Jane Doe  | password321 | Admin dashboard   |
| admin | admin     | admin123    | Admin dashboard   |

## Deployment

- **Backend** deploys to Heroku (a `Procfile` is included). Set the config vars
  `MONGO_URI`, `JWT_SECRET` and `CLIENT_ORIGINS`.
- **Frontends** build to static files with `npm run build` and can be hosted on
  Netlify, Vercel or Heroku. Set `VITE_API_URL` to the deployed backend URL.

See each app's own `README.md` for details.

## Project structure

```
.
├── backend/          # Express + MongoDB REST API
├── airbnb-frontend/  # Public Airbnb clone (React)
├── admin-frontend/   # Admin dashboard (React)
└── README.md
```
