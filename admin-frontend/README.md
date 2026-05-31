# Host Admin Dashboard

A React admin dashboard for managing accommodations and reservations in an Airbnb-style booking platform. Hosts can log in, browse their listings, create new listings (with image uploads), edit or delete existing ones, and review their reservations.

## Tech stack

- React 18 + Vite
- react-router-dom v6 for routing
- axios for API calls
- Plain CSS (no UI framework)

## Features

- JWT authentication with session persistence across page refreshes
- Protected routes that redirect unauthenticated users to the login page
- Full create / read / update / delete flow for listings
- Image upload via multipart form data, with image URLs as a fallback
- Form validation with inline error messages
- Loading, empty, and error states plus toast notifications
- Responsive layout for mobile and desktop

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the environment

Copy the example environment file and adjust the API URL if needed:

```bash
cp .env.example .env
```

`.env`:

```
VITE_API_URL=http://localhost:5000
```

### 3. Run the development server

```bash
npm run dev
```

The app runs on [http://localhost:5174](http://localhost:5174).

### 4. Build for production

```bash
npm run build
```

The production build is output to the `dist` folder. Preview it with `npm run preview`.

## Test credentials

| Username | Password    |
| -------- | ----------- |
| admin    | admin123    |
| Jane Doe | password321 |

## Project structure

```
src/
  api/axios.js              axios instance with base URL + auth token interceptor
  context/AuthContext.jsx   authentication state and persistence
  context/ToastContext.jsx  toast notification system
  components/
    Header.jsx              top navigation bar
    Logo.jsx                brand logo
    ListingForm.jsx         shared create/edit form
    ProtectedRoute.jsx      route guard for authenticated pages
    Spinner.jsx             loading indicator
  pages/
    Login.jsx
    Dashboard.jsx           list of all listings
    CreateListing.jsx
    EditListing.jsx
    Reservations.jsx
  App.jsx                   routes
  main.jsx                  entry point
```

## Routes

| Path         | Page              | Access        |
| ------------ | ----------------- | ------------- |
| `/login`     | Login             | Public        |
| `/`          | Dashboard         | Authenticated |
| `/dashboard` | Dashboard         | Authenticated |
| `/create`    | Create listing    | Authenticated |
| `/edit/:id`  | Edit listing      | Authenticated |
| `/reservations` | Reservations   | Authenticated |
