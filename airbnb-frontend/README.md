# airbnb-frontend

A user-facing Airbnb-style accommodation booking frontend built with Vite, React 18,
React Router v6 and Axios. It talks to a separate backend API for accommodations,
authentication and reservations.

## Features

- **Home page** with a hero banner, location inspiration cards, experiences,
  gift-card section and tabbed getaway inspiration.
- **Locations page** with a working location filter and detailed listing cards.
- **Listing details page** with an image gallery, full information sections and a
  sticky cost calculator that creates reservations.
- **Authentication** via a login modal, with a profile menu that shows reservations
  in a table and a log-out action.

## Getting started

### Prerequisites

- Node.js 18 or newer
- The backend API running (defaults to `http://localhost:5000`)

### Install

```bash
npm install
```

### Configure the API URL

Copy the example environment file and adjust if your backend runs elsewhere:

```bash
cp .env.example .env
```

```
VITE_API_URL=http://localhost:5000
```

### Run in development

```bash
npm run dev
```

The app runs on [http://localhost:5173](http://localhost:5173).

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Demo login

| Username | Password    |
| -------- | ----------- |
| John Doe | password123 |

## Project structure

```
src/
  api/axios.js          Axios instance with the auth token interceptor
  context/AuthContext   Authentication state and persistence
  components/           Reusable UI (Header, Footer, cards, calculator, etc.)
  pages/                Home, Locations, ListingDetails, Reservations
  index.css             Global styles
```
