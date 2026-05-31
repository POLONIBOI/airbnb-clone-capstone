# Airbnb Clone — Backend API

A REST API for an Airbnb clone built with Node.js, Express, MongoDB and
Mongoose. It handles accommodation listings, reservations and JWT based user
authentication.

## Tech stack

- Node.js + Express
- MongoDB + Mongoose
- JSON Web Tokens for authentication
- bcryptjs for password hashing
- Multer for image uploads

## Project structure

```
backend/
├── config/         # Database connection
├── controllers/    # Request handlers (business logic)
├── middleware/     # Auth, error handling, file uploads
├── models/         # Mongoose schemas
├── routes/         # Express routers
├── seed/           # Sample data importer
└── server.js       # App entry point
```

## Getting started

```bash
cd backend
npm install
cp .env.example .env      # then edit the values
npm run seed              # load sample users + listings
npm run dev               # start with auto-reload (or: npm start)
```

The server runs on `http://localhost:5000` by default.

### Running the tests

```bash
npm test
```

The suite (in `tests/`) boots the Express app against an in-memory MongoDB and
exercises every endpoint — auth, accommodation CRUD, reservation pricing and
error cases — so no running database is required.

### Security

- Passwords hashed with bcrypt; auth via JWT.
- `helmet` sets secure HTTP headers.
- `express-rate-limit` throttles the API (300 requests / 15 min per IP).
- Secrets are kept in environment variables (`.env`).

### Seeded logins

| Role  | Username | Password    |
|-------|----------|-------------|
| user  | John Doe | password123 |
| host  | Jane Doe | password321 |
| admin | admin    | admin123    |

## API reference

Full endpoint documentation with request/response examples is in
[`docs/API.md`](docs/API.md). Quick summary below.

Auth: send `Authorization: Bearer <token>` for protected routes.

### Users
| Method | Endpoint              | Access  | Description            |
|--------|-----------------------|---------|------------------------|
| POST   | `/api/users/register` | Public  | Create a user          |
| POST   | `/api/users/login`    | Public  | Log in, returns a JWT  |
| GET    | `/api/users/me`       | Private | Current user profile   |

### Accommodations
| Method | Endpoint                       | Access  | Description                  |
|--------|--------------------------------|---------|------------------------------|
| GET    | `/api/accommodations`          | Public  | List (filter `?location=`)   |
| GET    | `/api/accommodations/locations`| Public  | Distinct locations           |
| GET    | `/api/accommodations/:id`      | Public  | Single listing               |
| POST   | `/api/accommodations`          | Private | Create (supports image upload)|
| PUT    | `/api/accommodations/:id`      | Private | Update                       |
| DELETE | `/api/accommodations/:id`      | Private | Delete                       |

### Reservations
| Method | Endpoint                   | Access  | Description                |
|--------|----------------------------|---------|----------------------------|
| POST   | `/api/reservations`        | Private | Create a reservation       |
| GET    | `/api/reservations/user`   | Private | Reservations by the guest  |
| GET    | `/api/reservations/host`   | Private | Reservations for the host  |
| DELETE | `/api/reservations/:id`    | Private | Cancel a reservation       |

## Deployment (Heroku)

1. `heroku create your-app-name`
2. Set config vars: `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGINS`.
3. `git subtree push --prefix backend heroku main` (or deploy the backend
   folder as its own repo). A `Procfile` is included.

Environment variables are documented in `.env.example`.
