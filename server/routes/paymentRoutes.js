import express from 'express';
import { getPayments, createPayment, verifyPayment } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../config/cloudinary.js';

const router = express.Router();

router.route('/')
  .get(protect, getPayments)
  .post(upload.single('proofImage'), createPayment); 

router.route('/:id/verify')
  .put(protect, verifyPayment);

export default router;
