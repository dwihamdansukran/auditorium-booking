import express from 'express';
import { getBookings, getPublicBookings, createBooking, updateBookingStatus, updateBooking, deleteBooking, trackBooking } from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/public', getPublicBookings);
router.get('/track', trackBooking);
router.route('/')
  .get(protect, getBookings)
  .post(createBooking);

router.route('/:id/status')
  .put(protect, updateBookingStatus);

router.route('/:id')
  .put(protect, updateBooking)
  .delete(protect, deleteBooking);

export default router;
