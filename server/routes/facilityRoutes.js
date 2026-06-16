import express from 'express';
import { getFacilities, createFacility, updateFacility, deleteFacility } from '../controllers/facilityController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getFacilities)
  .post(protect, createFacility);

router.route('/:id')
  .put(protect, updateFacility)
  .delete(protect, deleteFacility);

export default router;
