const selfCareActivityService = require('../services/selfCareActivityService');

const list = async (req, res, next) => {
  try {
    const activities = await selfCareActivityService.getAllActivities(req.query.category);
    res.status(200).json({ status: 'success', data: activities });
  } catch (error) {
    next(error);
  }
};

const detail = async (req, res, next) => {
  try {
    const activity = await selfCareActivityService.getActivityById(req.params.id);
    res.status(200).json({ status: 'success', data: activity });
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const newActivity = await selfCareActivityService.createActivity(req.body);
    res.status(201).json({ status: 'success', message: 'Aktivitas self-care berhasil ditambahkan', data: newActivity });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const updatedActivity = await selfCareActivityService.updateActivity(req.params.id, req.body);
    res.status(200).json({ status: 'success', message: 'Aktivitas self-care berhasil diperbarui', data: updatedActivity });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await selfCareActivityService.deleteActivity(req.params.id);
    res.status(200).json({ status: 'success', message: 'Aktivitas self-care berhasil dihapus' });
  } catch (error) {
    next(error);
  }
};

module.exports = { list, detail, create, update, remove };