import Facility from '../models/Facility.js';

export const getFacilities = async (req, res) => {
  try {
    const facilities = await Facility.find();
    res.json(facilities);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const createFacility = async (req, res) => {
  try {
    const { name } = req.body;
    const newFacility = new Facility({ name });
    await newFacility.save();
    res.status(201).json(newFacility);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const updateFacility = async (req, res) => {
  try {
    const { name } = req.body;
    const facility = await Facility.findById(req.params.id);

    if (facility) {
      facility.name = name || facility.name;
      const updatedFacility = await facility.save();
      res.json(updatedFacility);
    } else {
      res.status(404).json({ message: 'Facility not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const deleteFacility = async (req, res) => {
  try {
    const facility = await Facility.findById(req.params.id);
    if (facility) {
      await Facility.deleteOne({ _id: facility._id });
      res.json({ message: 'Facility removed' });
    } else {
      res.status(404).json({ message: 'Facility not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
