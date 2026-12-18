
const catatanMoodRepository = require('../repositories/catatanMoodRepository');
const { normalizePagination } = require('../utils/pagination');
const { NotFoundError, ForbiddenError } = require('../errors');

function validateMoodData(body) {
  const moodId = Number(body.mood_id);
  const intensity = Number(body.intensity);
  const date = body.date;
  const notes = body.notes;

  if (!Number.isInteger(moodId) || moodId <= 0) {
    throw new Error('mood_id wajib diisi dengan ID yang valid');
  }

  if (!Number.isInteger(intensity) || intensity < 1 || intensity > 5) {
    throw new Error('intensity harus berupa angka 1 sampai 5');
  }

  if (
    typeof date !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(Date.parse(`${date}T00:00:00.000Z`)) ||
    new Date(`${date}T00:00:00.000Z`).toISOString().slice(0, 10) !== date
  ) {
    throw new Error('date wajib diisi dengan format YYYY-MM-DD');
  }

  if (notes !== undefined && notes !== null && typeof notes !== 'string') {
    throw new Error('notes harus berupa teks');
  }

  return {
    mood_id: moodId,
    intensity,
    date: new Date(`${date}T00:00:00.000Z`),
    notes: notes || null,
  };
}

async function list(userId, q, rawPage, rawLimit) {
  const idPengguna = Number(userId);

  const { page, limit } = normalizePagination(rawPage, rawLimit);
  const offset = (page - 1) * limit;

  const data = await catatanMoodRepository.findAllByUser(
    idPengguna, q, limit, offset
  );

  const total = await catatanMoodRepository.countByUser(idPengguna, q);

  return { data, total, page, limit };
}

async function authorizeOwner(userId, id) {
  const data = await catatanMoodRepository.findById(id);

  if (!data) {
    throw new NotFoundError('data tidak ditemukan');
  }

  if (data.user_id !== Number(userId)) {
    throw new ForbiddenError('Anda bukan pemilik data ini');
  }

  return data;
}

async function create(userId, body) {
  const data = validateMoodData(body);

  return catatanMoodRepository.create({
    ...data,
    user_id: Number(userId),
  });
}

async function update(userId, id, body) {
  await authorizeOwner(userId, id);

  const data = validateMoodData(body);

  return catatanMoodRepository.update(id, data);
}

async function remove(userId, id) {
  await authorizeOwner(userId, id);

  await catatanMoodRepository.remove(id);
}

module.exports = {
  list,
  detail: authorizeOwner,
  create,
  update,
  remove,
};
