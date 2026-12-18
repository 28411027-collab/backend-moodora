
const profileService = require('../services/profileService');

const remove = async (req, res, next) => {
  try {
    await profileService.deleteProfile(req.userId);

    res.status(200).json({
      status: 'success',
      message: 'Akun berhasil dihapus',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  // pertahankan handler lama
  remove,
};
