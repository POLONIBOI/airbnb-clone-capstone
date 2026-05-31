import express from 'express';
import {
  createAccommodation,
  getAccommodations,
  getAccommodationById,
  updateAccommodation,
  deleteAccommodation,
  getLocations,
} from '../controllers/accommodationController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Static sub-route must be declared before "/:id" so it is not treated as an id.
router.get('/locations', getLocations);

router
  .route('/')
  .get(getAccommodations)
  .post(protect, upload.array('images', 5), createAccommodation);

router
  .route('/:id')
  .get(getAccommodationById)
  .put(protect, upload.array('images', 5), updateAccommodation)
  .delete(protect, deleteAccommodation);

export default router;
