import express from 'express';
import {
  addHabit,
  deleteHabit,
  getHabits,
  markHabitCompleted,
  updateHabit,
} from '../controllers/habitController.js';

const router = express.Router();

router.route('/').get(getHabits).post(addHabit);
router.route('/:id').put(updateHabit).delete(deleteHabit);
router.put('/:id/complete', markHabitCompleted);

export default router;
