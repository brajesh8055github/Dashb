const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res, next) => {
  try {
    const t = await Task.create({
      user: req.userId,
      title: req.body.title
    });
    res.status(201).json(t);
  } catch (e) {
    next(e);
  }
});

router.get('/', auth, async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (e) {
    next(e);
  }
});

router.put('/:id', auth, async (req, res, next) => {
  try {
    const t = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true }
    );
    if (!t) return res.status(404).json({ msg: 'Not found' });
    res.json(t);
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    const t = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });
    if (!t) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
