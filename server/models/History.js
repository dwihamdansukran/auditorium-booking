import mongoose from 'mongoose';

const historySchema = new mongoose.Schema({
  eventName: {
    type: String,
    required: true,
  },
  organizer: {
    type: String,
    required: true,
  },
  eventDate: {
    type: Date,
    required: true,
  },
}, { timestamps: true });

const History = mongoose.model('History', historySchema);
export default History;
