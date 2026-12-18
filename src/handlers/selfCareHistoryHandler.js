
const selfCareHistoryService = require('../services/selfCareHistoryService');

const list = async (req, res, next) => {
  try {
    const histories = await selfCareHistoryService.getUserHistories(req.userId);
    res.status(200).json({ status: 'success', data: histories });
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const newHistory = await selfCareHistoryService.createHistory(req.userId, req.body);
    res.status(201).json({
      status: 'success',
      message: 'Riwayat self-care berhasil dicatat',
      data: newHistory
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await selfCareHistoryService.deleteHistory(req.params.id, req.userId);
    res.status(200).json({
      status: 'success',
      message: 'Riwayat self-care berhasil dihapus'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { list, create, remove };
