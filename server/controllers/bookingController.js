import Booking from '../models/Booking.js';
import { sendBookingApproved, sendBookingRejected } from '../services/emailService.js';

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('category', 'name price');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get public bookings (only approved, completed, waiting payment, waiting verification)
// @route   GET /api/bookings/public
// @access  Public
export const getPublicBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      status: { $in: ['Approved', 'Waiting Payment', 'Waiting Verification', 'Completed'] }
    }).select('name institution eventDate eventTime status');
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Create a booking
// @route   POST /api/bookings
// @access  Public
export const createBooking = async (req, res) => {
  try {
    const { name, institution, email, phone, category, eventDate, eventTime, description } = req.body;
    const newBooking = new Booking({
      name, institution, email, phone, category, eventDate, eventTime, description
    });
    await newBooking.save();
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update a booking status
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      booking.status = status || booking.status;
      const updatedBooking = await booking.save();
      
      // Send Email Notification to User based on status
      if (status === 'Waiting Payment') {
        await sendBookingApproved(booking.email, booking);
      } else if (status === 'Rejected') {
        await sendBookingRejected(booking.email, booking);
      }
      
      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update full booking data (edit)
// @route   PUT /api/bookings/:id
// @access  Private/Admin
export const updateBooking = async (req, res) => {
  try {
    const { name, institution, email, phone, category, eventDate, eventTime, description, status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      booking.name = name || booking.name;
      booking.institution = institution || booking.institution;
      booking.email = email || booking.email;
      booking.phone = phone || booking.phone;
      booking.category = category || booking.category;
      booking.eventDate = eventDate || booking.eventDate;
      booking.eventTime = eventTime || booking.eventTime;
      booking.description = description || booking.description;
      booking.status = status || booking.status;

      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Delete a booking
// @route   DELETE /api/bookings/:id
// @access  Private/Admin
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (booking) {
      await Booking.deleteOne({ _id: booking._id });
      res.json({ message: 'Booking removed' });
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get booking status by Email
// @route   GET /api/bookings/track
// @access  Public
export const trackBooking = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }
    const bookings = await Booking.find({ email }).populate('category', 'name price').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
