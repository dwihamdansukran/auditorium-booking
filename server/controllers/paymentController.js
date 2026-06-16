import Payment from '../models/Payment.js';
import Booking from '../models/Booking.js';
import { sendPaymentVerified } from '../services/emailService.js';

export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('bookingId');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const createPayment = async (req, res) => {
  try {
    const { bookingId, amount } = req.body;
    // Assuming multer processes the file and Cloudinary returns the URL in req.file.path
    if (!req.file) {
      return res.status(400).json({ message: 'Proof image is required' });
    }
    
    const newPayment = new Payment({
      bookingId,
      amount,
      proofImage: req.file.path
    });
    
    await newPayment.save();
    
    // Update booking status to Waiting Verification
    const booking = await Booking.findById(bookingId);
    if (booking) {
      booking.status = 'Waiting Verification';
      await booking.save();
    }

    res.status(201).json(newPayment);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { status } = req.body; // 'Verified' or 'Rejected'
    const payment = await Payment.findById(req.params.id);

    if (payment) {
      payment.status = status;
      const updatedPayment = await payment.save();
      
      if (status === 'Verified') {
        const booking = await Booking.findById(payment.bookingId);
        if (booking) {
          booking.status = 'Completed';
          await booking.save();
          // Send notification email for completed booking
          await sendPaymentVerified(booking.email, booking);
        }
      }

      res.json(updatedPayment);
    } else {
      res.status(404).json({ message: 'Payment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
