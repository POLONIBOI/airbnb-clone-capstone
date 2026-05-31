# API Reference

Base URL (local): `http://localhost:5000`
Base URL (production): `https://airbnb-clone-api-pi.vercel.app`

All responses are JSON. Protected endpoints require an `Authorization` header:

```
Authorization: Bearer <token>
```

A token is returned by the register and login endpoints.

---

## Health

### `GET /api/health`
Returns service status (does not touch the database).

**200**
```json
{ "status": "ok" }
```

---

## Users

### `POST /api/users/register`
Create a new user.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| username | string | yes | unique |
| email | string | no | unique if provided |
| password | string | yes | min 6 chars |
| role | string | no | `user` \| `host` \| `admin` (default `user`) |

**201**
```json
{ "_id": "...", "username": "Jane Doe", "email": "jane@example.com", "role": "host", "token": "<jwt>" }
```
**409** username already in use.

### `POST /api/users/login`
Authenticate with a username **or** email.

| Field | Type | Required |
|-------|------|----------|
| username | string | yes (accepts a username or an email) |
| password | string | yes |

**200**
```json
{ "_id": "...", "username": "Jane Doe", "email": "jane@example.com", "role": "host", "token": "<jwt>" }
```
**401** invalid credentials.

### `GET /api/users/me`  🔒
Returns the authenticated user's profile.

---

## Accommodations

### `GET /api/accommodations`
List all listings. Optional query `?location=New York` filters by location (case-insensitive).

**200** — array of accommodation objects.

### `GET /api/accommodations/locations`
Distinct list of locations that have listings.

**200**
```json
["Aspen", "Cape Town", "New York", "Paris"]
```

### `GET /api/accommodations/:id`
Single listing. **404** if not found.

### `POST /api/accommodations`  🔒
Create a listing. Accepts JSON or `multipart/form-data` (field `images` for file uploads). `amenities` and `images` may be sent as arrays or comma-separated strings.

Body fields: `title, location, description, type, bedrooms, bathrooms, guests, amenities[], price, weeklyDiscount, cleaningFee, serviceFee, occupancyTaxes, images[]`.

**201** — the created listing. **400** on validation error.

### `PUT /api/accommodations/:id`  🔒
Update a listing (same body as create). **200** updated listing.

### `DELETE /api/accommodations/:id`  🔒
Delete a listing. **200**
```json
{ "message": "Accommodation removed", "id": "..." }
```

---

## Reservations

### `POST /api/reservations`  🔒
Create a reservation. The total is computed server-side
(`price × nights − weekly discount + cleaning + service + occupancy taxes`;
the weekly discount applies for stays of 7+ nights).

| Field | Type | Required |
|-------|------|----------|
| accommodationId | string | yes |
| checkIn | date | yes |
| checkOut | date | yes |
| guests | number | no (default 1) |

**201** — the created reservation including `nights` and `totalPrice`.

### `GET /api/reservations/user`  🔒
Reservations made by the logged-in guest.

### `GET /api/reservations/host`  🔒
Reservations for accommodations owned by the logged-in host.

### `DELETE /api/reservations/:id`  🔒
Cancel a reservation (guest who booked it or the host). **200** on success,
**403** if the caller is neither.

---

## Status codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Validation / bad request |
| 401 | Missing or invalid authentication |
| 403 | Authenticated but not permitted |
| 404 | Resource not found |
| 409 | Conflict (duplicate) |
| 429 | Rate limit exceeded |
| 500 | Server error |
