const selfCareHistoryRepository = require('../repositories/selfCareHistoryRepository');
const selfCareActivityRepository = require('../repositories/selfCareActivityRepository');

const getUserHistories = async (userId) => {
  return await selfCareHistoryRepository.findByUserId(userId);
};

const createHistory = async (userId, data) => {
  if (!data.activity_id) {
    const error = new Error('activity_id wajib diisi');
    error.statusCode = 400;
    throw error;
  }

  // Pastikan aktivitas self-care memang ada di database
  const activity = await selfCareActivityRepository.findById(data.activity_id);
  if (!activity) {
    const error = new Error('Aktivitas self-care tidak ditemukan');
    error.statusCode = 404;
    throw error;
  }

  return await selfCareHistoryRepository.create({
    user_id: userId,
    activity_id: data.activity_id,
    status: data.status || 'completed',
  });
};

const deleteHistory = async (id, userId) => {
  const history = await selfCareHistoryRepository.findById(id);
  if (!history) {
    const error = new Error('Riwayat self-care tidak ditemukan');
    error.statusCode = 404;
    throw error;
  }

  // Cegah user menghapus riwayat milik user lain
  if (history.user_id !== Number(userId)) {
    const error = new Error('Tidak memiliki akses untuk menghapus riwayat ini');
    error.statusCode = 403;
    throw error;
  }

  return await selfCareHistoryRepository.remove(id);
};

module.exports = {
  getUserHistories,
  createHistory,
  deleteHistory,
};