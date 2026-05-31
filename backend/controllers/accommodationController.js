import Accommodation from '../models/Accommodation.js';

/**
 * Normalise the request body into the shape the model expects.
 * Handles JSON bodies as well as multipart/form-data (where arrays arrive as
 * strings) and merges any uploaded image file paths.
 */
const buildPayload = (req) => {
  const body = { ...req.body };

  // Fields that may arrive as comma separated strings or JSON strings.
  ['amenities', 'images'].forEach((key) => {
    if (typeof body[key] === 'string') {
      try {
        body[key] = JSON.parse(body[key]);
      } catch {
        body[key] = body[key]
          .split(',')
          .map((v) => v.trim())
          .filter(Boolean);
      }
    }
  });

  if (typeof body.specificRatings === 'string') {
    try {
      body.specificRatings = JSON.parse(body.specificRatings);
    } catch {
      delete body.specificRatings;
    }
  }

  // Merge uploaded files (from multer) into the images array.
  if (req.files && req.files.length) {
    const uploaded = req.files.map((f) => `/uploads/${f.filename}`);
    body.images = [...(body.images || []), ...uploaded];
  }

  return body;
};

/**
 * @desc   Create a new accommodation listing
 * @route  POST /api/accommodations
 * @access Private
 */
export const createAccommodation = async (req, res, next) => {
  try {
    const payload = buildPayload(req);
    if (req.user) payload.host_id = req.user._id;

    const accommodation = await Accommodation.create(payload);
    res.status(201).json(accommodation);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Get all accommodation listings (optionally filtered by location)
 * @route  GET /api/accommodations?location=New%20York
 * @access Public
 */
export const getAccommodations = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.location) {
      filter.location = new RegExp(`^${req.query.location}$`, 'i');
    }

    const accommodations = await Accommodation.find(filter).sort({ createdAt: -1 });
    res.json(accommodations);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Get a single accommodation by id
 * @route  GET /api/accommodations/:id
 * @access Public
 */
export const getAccommodationById = async (req, res, next) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);
    if (!accommodation) {
      res.status(404);
      throw new Error('Accommodation not found');
    }
    res.json(accommodation);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Update an accommodation listing
 * @route  PUT /api/accommodations/:id
 * @access Private
 */
export const updateAccommodation = async (req, res, next) => {
  try {
    const payload = buildPayload(req);

    const accommodation = await Accommodation.findByIdAndUpdate(
      req.params.id,
      payload,
      { new: true, runValidators: true }
    );

    if (!accommodation) {
      res.status(404);
      throw new Error('Accommodation not found');
    }
    res.json(accommodation);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Delete an accommodation listing
 * @route  DELETE /api/accommodations/:id
 * @access Private
 */
export const deleteAccommodation = async (req, res, next) => {
  try {
    const accommodation = await Accommodation.findByIdAndDelete(req.params.id);
    if (!accommodation) {
      res.status(404);
      throw new Error('Accommodation not found');
    }
    res.json({ message: 'Accommodation removed', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Get the distinct list of locations that have listings
 * @route  GET /api/accommodations/locations
 * @access Public
 */
export const getLocations = async (req, res, next) => {
  try {
    const locations = await Accommodation.distinct('location');
    res.json(locations);
  } catch (error) {
    next(error);
  }
};
