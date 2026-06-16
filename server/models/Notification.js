import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  userId: {
    type: String, // could be email or an ObjectId if we have users
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Unread', 'Read'],
    default: 'Unread',
  },
}, { timestamps: true });

const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;
