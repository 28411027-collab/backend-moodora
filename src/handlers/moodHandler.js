const moodService = require('../services/moodService');

const list = async (req, res, next) => {
  try {
    const moods = await moodService.getAllMoods();
    res.status(200).json({ status: 'success', data: moods });
  } catch (error) {
    next(error);
  }
};

const detail = async (req, res, next) => {
  try {
    const mood = await moodService.getMoodById(req.params.id);
    res.status(200).json({ status: 'success', data: mood });
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const newMood = await moodService.createMood(req.body);
    res.status(201).json({ status: 'success', message: 'Mood berhasil ditambahkan', data: newMood });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const updatedMood = await moodService.updateMood(req.params.id, req.body);
    res.status(200).json({ status: 'success', message: 'Mood berhasil diperbarui', data: updatedMood });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await moodService.deleteMood(req.params.id);
    res.status(200).json({ status: 'success', message: 'Mood berhasil dihapus' });
  } catch (error) {
    next(error);
  }
};

module.exports = { list, detail, create, update, remove };