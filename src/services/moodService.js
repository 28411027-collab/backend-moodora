const moodRepository = require('../repositories/moodRepository');

const getAllMoods = async () => {
  return await moodRepository.findAll();
};

const getMoodById = async (id) => {
  const mood = await moodRepository.findById(id);
  if (!mood) {
    const error = new Error('Data mood tidak ditemukan');
    error.statusCode = 404;
    throw error;
  }
  return mood;
};

const createMood = async (data) => {
  if (!data.emotion || !data.emoji) {
    const error = new Error('Emotion dan emoji wajib diisi');
    error.statusCode = 400;
    throw error;
  }
  return await moodRepository.create(data);
};

const updateMood = async (id, data) => {
  await getMoodById(id); // Validasi apakah data ada
  return await moodRepository.update(id, data);
};

const deleteMood = async (id) => {
  await getMoodById(id);
  return await moodRepository.remove(id);
};

module.exports = {
  getAllMoods,
  getMoodById,
  createMood,
  updateMood,
  deleteMood,
};