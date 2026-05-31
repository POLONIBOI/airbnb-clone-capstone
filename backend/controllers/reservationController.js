import Reservation from '../models/Reservation.js';
import Accommodation from '../models/Accommodation.js';

// Whole number of nights between two dates (minimum 1).
const nightsBetween = (checkIn, checkOut) => {
  const ms = new Date(checkOut) - new Date(checkIn);
  return Math.max(1, Math.round(ms / (1000 * 60 * 60 * 24)));
};

/**
 * @desc   Create a reservation
 * @route  POST /api/reservations
 * @access Private
 */
export const createReservation = async (req, res, next) => {
  try {
    const { accommodationId, checkIn, checkOut, guests } = req.body;

    if (!accommodationId || !checkIn || !checkOut) {
      res.status(400);
      throw new Error('accommodationId, checkIn and checkOut are required');
    }

    const accommodation = await Accommodation.findById(accommodationId);
    if (!accommodation) {
      res.status(404);
      throw new Error('Accommodation not found');
    }

    const nights = nightsBetween(checkIn, checkOut);

    // Pricing breakdown mirrors the cost calculator on the frontend.
    const base = accommodation.price * nights;
    const weeklyDiscount =
      nights >= 7 ? (base * (accommodation.weeklyDiscount || 0)) / 100 : 0;
    const totalPrice =
      base -
      weeklyDiscount +
      (accommodation.cleaningFee || 0) +
      (accommodation.serviceFee || 0) +
      (accommodation.occupancyTaxes || 0);

    const reservation = await Reservation.create({
      accommodation: accommodation._id,
      accommodationTitle: accommodation.title,
      location: accommodation.location,
      image: accommodation.images?.[0] || '',
      user: req.user._id,
      host_id: accommodation.host_id,
      checkIn,
      checkOut,
      guests: guests || 1,
      nights,
      totalPrice: Math.round(totalPrice),
    });

    res.status(201).json(reservation);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Get reservations made by the logged-in user (guest)
 * @route  GET /api/reservations/user
 * @access Private
 */
export const getReservationsByUser = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(reservations);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Get reservations for accommodations owned by the logged-in host
 * @route  GET /api/reservations/host
 * @access Private (host)
 */
export const getReservationsByHost = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ host_id: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(reservations);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Delete (cancel) a reservation
 * @route  DELETE /api/reservations/:id
 * @access Private
 */
export const deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      res.status(404);
      throw new Error('Reservation not found');
    }

    // Only the guest who booked it or the host can remove it.
    const isOwner = reservation.user.equals(req.user._id);
    const isHost = reservation.host_id && reservation.host_id.equals(req.user._id);
    if (!isOwner && !isHost) {
      res.status(403);
      throw new Error('You cannot delete this reservation');
    }

    await reservation.deleteOne();
    res.json({ message: 'Reservation removed', id: req.params.id });
  } catch (error) {
    next(error);
  }
};
