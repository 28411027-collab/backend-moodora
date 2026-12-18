const catatanMoodService = require('../services/catatanMoodService');
const { ok, paginated } = require('../utils/response');
const { parseId } = require('../utils/validate');

async function list(req, res, next) {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const { data, total, page, limit } = await catatanMoodService.list(
      req.userId,
      q,
      req.query.page,
      req.query.limit
    );
    paginated(res, 200, data, page, limit, total);
  } catch (err) {
    next(err);
  }
}

async function detail(req, res, next) {
  try {
    const item = await catatanMoodService.detail(req.userId, parseId(req.params.id));
    ok(res, 200, item);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const created = await catatanMoodService.create(req.userId, req.body);
    ok(res, 201, created);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const updated = await catatanMoodService.update(req.userId, parseId(req.params.id), req.body);
    ok(res, 200, updated);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await catatanMoodService.remove(req.userId, parseId(req.params.id));
    ok(res, 200, { message: 'data berhasil dihapus' });
  } catch (err) {
    next(err);
  }
}

module.exports = { list, detail, create, update, remove };