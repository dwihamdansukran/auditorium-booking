import express from 'express';
import { getHistories, createHistory, deleteHistory } from '../controllers/historyController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getHistories) // Public access for riwayat
  .post(protect, createHistory);

router.route('/:id')
  .delete(protect, deleteHistory);

export default router;
