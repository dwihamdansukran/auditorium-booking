import History from '../models/History.js';

export const getHistories = async (req, res) => {
  try {
    const histories = await History.find().sort({ eventDate: -1 });
    res.json(histories);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const createHistory = async (req, res) => {
  try {
    const { eventName, organizer, eventDate } = req.body;
    const newHistory = new History({ eventName, organizer, eventDate });
    await newHistory.save();
    res.status(201).json(newHistory);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const deleteHistory = async (req, res) => {
  try {
    const history = await History.findById(req.params.id);
    if (history) {
      await History.deleteOne({ _id: history._id });
      res.json({ message: 'History removed' });
    } else {
      res.status(404).json({ message: 'History not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
