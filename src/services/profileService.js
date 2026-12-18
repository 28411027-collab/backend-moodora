
const profileRepository = require('../repositories/profileRepository');

const deleteProfile = async (userId) => {
  return await profileRepository.deleteById(userId);
};

module.exports = {
  // pertahankan fungsi service kamu yang sudah ada
  deleteProfile,
};
