import mongoose from 'mongoose';

/**
 * Per-category review scores shown on the listing details page.
 */
const specificRatingsSchema = new mongoose.Schema(
  {
    cleanliness: { type: Number, default: 0 },
    communication: { type: Number, default: 0 },
    checkIn: { type: Number, default: 0 },
    accuracy: { type: Number, default: 0 },
    location: { type: Number, default: 0 },
    value: { type: Number, default: 0 },
  },
  { _id: false }
);

/**
 * Accommodation (property listing) schema.
 * Mirrors the data structure described in the project brief.
 */
const accommodationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    type: {
      type: String,
      required: [true, 'Accommodation type is required'],
      default: 'Entire apartment',
    },
    images: {
      type: [String],
      default: [],
    },
    bedrooms: { type: Number, required: true, min: 0 },
    bathrooms: { type: Number, required: true, min: 0 },
    guests: { type: Number, required: true, min: 1 },
    amenities: { type: [String], default: [] },

    // Pricing
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    weeklyDiscount: { type: Number, default: 0 }, // percentage
    cleaningFee: { type: Number, default: 0 },
    serviceFee: { type: Number, default: 0 },
    occupancyTaxes: { type: Number, default: 0 },

    // Reviews
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    specificRatings: { type: specificRatingsSchema, default: () => ({}) },

    // Host / extras
    host: { type: String, default: 'Host' },
    host_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    enhancedCleaning: { type: Boolean, default: false },
    selfCheckIn: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Accommodation = mongoose.model('Accommodation', accommodationSchema);

export default Accommodation;
