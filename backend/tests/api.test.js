import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MongoMemoryServer } from 'mongodb-memory-server';

// These tests boot the real Express app against an in-memory MongoDB, so they
// exercise the full request -> controller -> database path without needing a
// running MongoDB instance.

let mongo;
let server;
let base;
let token;
let accommodationId;
let reservationId;

before(async () => {
  mongo = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongo.getUri('airbnb-clone-test');
  process.env.JWT_SECRET = 'test-secret';
  process.env.JWT_EXPIRES_IN = '1h';
  process.env.CLIENT_ORIGINS = '';

  const { default: app } = await import('../app.js');
  await new Promise((resolve) => {
    server = app.listen(0, resolve); // port 0 = random free port
  });
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((r) => server.close(r));
  if (mongo) await mongo.stop();
});

const post = (path, body, auth) =>
  fetch(`${base}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(auth ? { Authorization: `Bearer ${auth}` } : {}),
    },
    body: JSON.stringify(body),
  });

test('health check responds without a database', async () => {
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
});

test('registers a host and returns a token', async () => {
  const res = await post('/api/users/register', {
    username: 'Jane Doe',
    email: 'jane@example.com',
    password: 'password321',
    role: 'host',
  });
  const body = await res.json();
  assert.equal(res.status, 201);
  assert.ok(body.token);
  token = body.token;
});

test('logs in with username', async () => {
  const res = await post('/api/users/login', {
    username: 'Jane Doe',
    password: 'password321',
  });
  assert.equal(res.status, 200);
  assert.ok((await res.json()).token);
});

test('logs in with email', async () => {
  const res = await post('/api/users/login', {
    username: 'jane@example.com',
    password: 'password321',
  });
  assert.equal(res.status, 200);
});

test('rejects an invalid password with 401', async () => {
  const res = await post('/api/users/login', {
    username: 'Jane Doe',
    password: 'wrong',
  });
  assert.equal(res.status, 401);
});

test('rejects creating an accommodation without a token', async () => {
  const res = await post('/api/accommodations', { title: 'x' });
  assert.equal(res.status, 401);
});

test('creates an accommodation when authenticated', async () => {
  const res = await post(
    '/api/accommodations',
    {
      title: 'Modern Apartment in New York',
      location: 'New York',
      description: 'Stay in the heart of New York City for a week or more.',
      type: 'Entire apartment',
      images: ['https://example.com/a.jpg'],
      bedrooms: 2,
      bathrooms: 2,
      guests: 4,
      amenities: ['Wifi', 'Kitchen'],
      price: 320,
      weeklyDiscount: 10,
      cleaningFee: 50,
      serviceFee: 45,
      occupancyTaxes: 30,
    },
    token
  );
  const body = await res.json();
  assert.equal(res.status, 201);
  assert.ok(body._id);
  accommodationId = body._id;
});

test('lists accommodations and filters by location', async () => {
  const all = await (await fetch(`${base}/api/accommodations`)).json();
  assert.equal(all.length, 1);

  const filtered = await (
    await fetch(`${base}/api/accommodations?location=New York`)
  ).json();
  assert.equal(filtered.length, 1);

  const empty = await (
    await fetch(`${base}/api/accommodations?location=Nowhere`)
  ).json();
  assert.equal(empty.length, 0);
});

test('returns distinct locations', async () => {
  const locations = await (
    await fetch(`${base}/api/accommodations/locations`)
  ).json();
  assert.ok(locations.includes('New York'));
});

test('creates a reservation and prices it correctly', async () => {
  // 320 * 7 = 2240, weekly 10% = 224, + 50 + 45 + 30 => 2141
  const res = await post(
    '/api/reservations',
    {
      accommodationId,
      checkIn: '2026-07-01',
      checkOut: '2026-07-08',
      guests: 2,
    },
    token
  );
  const body = await res.json();
  assert.equal(res.status, 201);
  assert.equal(body.nights, 7);
  assert.equal(body.totalPrice, 2141);
  reservationId = body._id;
});

test('returns reservations for the host', async () => {
  const res = await fetch(`${base}/api/reservations/host`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).length, 1);
});

test('deletes a reservation and an accommodation', async () => {
  const r1 = await fetch(`${base}/api/reservations/${reservationId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(r1.status, 200);

  const r2 = await fetch(`${base}/api/accommodations/${accommodationId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(r2.status, 200);
});

test('returns 404 for unknown routes', async () => {
  const res = await fetch(`${base}/api/nope`);
  assert.equal(res.status, 404);
});
