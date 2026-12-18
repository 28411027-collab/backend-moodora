const selfCareActivityRepository = require('../repositories/selfCareActivityRepository');

const getAllActivities = async (category) => {
  return await selfCareActivityRepository.findAll(category);
};

const getActivityById = async (id) => {
  const activity = await selfCareActivityRepository.findById(id);
  if (!activity) {
    const error = new Error('Aktivitas self-care tidak ditemukan');
    error.statusCode = 404;
    throw error;
  }
  return activity;
};

const createActivity = async (data) => {
  if (!data.activity_title || !data.category || !data.duration) {
    const error = new Error('Judul aktivitas, kategori, dan durasi wajib diisi');
    error.statusCode = 400;
    throw error;
  }
  return await selfCareActivityRepository.create(data);
};

const updateActivity = async (id, data) => {
  await getActivityById(id);
  return await selfCareActivityRepository.update(id, data);
};

const deleteActivity = async (id) => {
  await getActivityById(id);
  return await selfCareActivityRepository.remove(id);
};

module.exports = {
  getAllActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity,
};