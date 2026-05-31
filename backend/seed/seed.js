import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Accommodation from '../models/Accommodation.js';
import Reservation from '../models/Reservation.js';

dotenv.config();

// Reusable image sets (royalty-free Unsplash photos).
const img = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

const apartmentImages = [
  img('1502672260266-1c1ef2d93688'),
  img('1493809842364-78817add7ffb'),
  img('1522708323590-d24dbb6b0267'),
  img('1560448204-e02f11c3d0e2'),
  img('1505691938895-1758d7feb511'),
];
const cabinImages = [
  img('1449158743715-0a90ebb6d2d8'),
  img('1518780664697-55e3ad937233'),
  img('1542718610-a1d656d1884c'),
  img('1520250497591-112f2f40a3f4'),
  img('1564013799919-ab600027ffc6'),
];
const beachImages = [
  img('1507525428034-b723cf961d3e'),
  img('1505228395891-9a51e7e86bf6'),
  img('1499793983690-e29da59ef1c2'),
  img('1473116763249-2faaef81ccda'),
  img('1519046904884-53103b34b206'),
];

const users = [
  { username: 'John Doe', email: 'john@example.com', password: 'password123', role: 'user' },
  { username: 'Jane Doe', email: 'jane@example.com', password: 'password321', role: 'host' },
  { username: 'admin', email: 'admin@example.com', password: 'admin123', role: 'admin' },
];

const baseRatings = {
  cleanliness: 4.8,
  communication: 4.7,
  checkIn: 4.9,
  accuracy: 4.6,
  location: 4.9,
  value: 4.5,
};

// Factory to keep listing definitions compact.
const make = (overrides) => ({
  type: 'Entire apartment',
  bedrooms: 2,
  bathrooms: 1,
  guests: 4,
  amenities: ['Wifi', 'Kitchen', 'Free parking', 'Air conditioning'],
  weeklyDiscount: 10,
  cleaningFee: 50,
  serviceFee: 45,
  occupancyTaxes: 30,
  enhancedCleaning: true,
  selfCheckIn: true,
  specificRatings: baseRatings,
  ...overrides,
});

const buildAccommodations = (hostId) => [
  make({
    title: 'Modern Apartment in New York',
    location: 'New York',
    description:
      'Stay in the heart of New York City in this bright, modern apartment. Walk to Central Park, top restaurants and the subway.',
    images: apartmentImages,
    price: 320,
    rating: 4.85,
    reviews: 320,
    host: 'Jane',
    host_id: hostId,
  }),
  make({
    title: 'Cosy Studio near Times Square',
    location: 'New York',
    type: 'Private room',
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    description: 'A compact, stylish studio steps away from Times Square.',
    images: apartmentImages.slice().reverse(),
    price: 180,
    rating: 4.6,
    reviews: 145,
    host: 'Jane',
    host_id: hostId,
  }),
  make({
    title: 'Beachfront Villa in Cape Town',
    location: 'Cape Town',
    type: 'Entire villa',
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    description:
      'Wake up to the sound of the ocean in this stunning beachfront villa with panoramic views of the Atlantic.',
    images: beachImages,
    price: 540,
    rating: 4.95,
    reviews: 210,
    host: 'Jane',
    host_id: hostId,
  }),
  make({
    title: 'Mountain Cabin in Aspen',
    location: 'Aspen',
    type: 'Entire cabin',
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    amenities: ['Wifi', 'Fireplace', 'Hot tub', 'Free parking'],
    description:
      'A warm wooden cabin tucked into the mountains, perfect for a ski getaway.',
    images: cabinImages,
    price: 410,
    rating: 4.9,
    reviews: 98,
    host: 'Jane',
    host_id: hostId,
  }),
  make({
    title: 'Charming Loft in Paris',
    location: 'Paris',
    description:
      'A romantic loft with views of the rooftops of Paris, minutes from the Louvre.',
    images: apartmentImages,
    price: 290,
    rating: 4.75,
    reviews: 176,
    host: 'Jane',
    host_id: hostId,
  }),
  make({
    title: 'Seaside Bungalow in Cape Town',
    location: 'Cape Town',
    type: 'Entire bungalow',
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    description: 'A relaxed bungalow a short stroll from Camps Bay beach.',
    images: beachImages.slice().reverse(),
    price: 260,
    rating: 4.7,
    reviews: 132,
    host: 'Jane',
    host_id: hostId,
  }),
];

const importData = async () => {
  await connectDB();
  try {
    await Reservation.deleteMany();
    await Accommodation.deleteMany();
    await User.deleteMany();

    // Insert users one by one so the password-hashing hook runs.
    const createdUsers = [];
    for (const u of users) {
      createdUsers.push(await User.create(u));
    }
    const host = createdUsers.find((u) => u.role === 'host');

    await Accommodation.insertMany(buildAccommodations(host._id));

    console.log('Sample data imported.');
    console.log('Logins:');
    users.forEach((u) => console.log(`  ${u.role.padEnd(6)} ${u.username} / ${u.password}`));
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

const destroyData = async () => {
  await connectDB();
  try {
    await Reservation.deleteMany();
    await Accommodation.deleteMany();
    await User.deleteMany();
    console.log('All data removed.');
    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

// `node seed/seed.js -d` clears the database, otherwise it imports sample data.
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
