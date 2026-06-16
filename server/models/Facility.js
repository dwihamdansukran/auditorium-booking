import mongoose from 'mongoose';

const facilitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
}, { timestamps: true });

const Facility = mongoose.model('Facility', facilitySchema);
export default Facility;
