import Habit from '../models/Habit.js';

const calculateStreak = (history) => {
  const historySet = new Set(history);
  let streak = 0;

  for (let i = 0; i < 7; i += 1) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dayKey = date.toISOString().slice(0, 10);
    if (historySet.has(dayKey)) {
      streak += 1;
    } else {
      break;
    }
  }

  return streak;
};

export const getHabits = async (req, res) => {
  const habits = await Habit.find().sort({ createdAt: -1 });
  res.json(habits);
};

export const addHabit = async (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    res.status(400);
    throw new Error('Habit name is required');
  }

  const habit = await Habit.create({
    name: name.trim(),
    history: [],
    streak: 0,
  });

  res.status(201).json(habit);
};

export const updateHabit = async (req, res) => {
  const habit = await Habit.findById(req.params.id);
  if (!habit) {
    res.status(404);
    throw new Error('Habit not found');
  }

  const { name } = req.body;
  if (name && name.trim()) {
    habit.name = name.trim();
  }

  if (req.body.history) {
    habit.history = req.body.history;
    habit.streak = calculateStreak(habit.history);
  }

  const updatedHabit = await habit.save();
  res.json(updatedHabit);
};

export const deleteHabit = async (req, res) => {
  const habit = await Habit.findById(req.params.id);
  if (!habit) {
    res.status(404);
    throw new Error('Habit not found');
  }

  await habit.remove();
  res.json({ message: 'Habit deleted successfully' });
};

export const markHabitCompleted = async (req, res) => {
  const habit = await Habit.findById(req.params.id);
  if (!habit) {
    res.status(404);
    throw new Error('Habit not found');
  }

  const today = new Date().toISOString().slice(0, 10);
  const historySet = new Set(habit.history);

  if (historySet.has(today)) {
    historySet.delete(today);
  } else {
    historySet.add(today);
  }

  habit.history = Array.from(historySet).sort();
  habit.streak = calculateStreak(habit.history);

  const updatedHabit = await habit.save();
  res.json(updatedHabit);
};
