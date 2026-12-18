
const prisma = require('../prisma');

// Kolom yang diambil dari database
const kolom = {
  id: true,
  user_id: true,
  mood_id: true,
  intensity: true,
  notes: true,
  date: true,
  created_at: true,
};

// Mengubah tanggal menjadi YYYY-MM-DD
function mapRow(row) {
  if (!row) return row;

  return {
    ...row,
    date: row.date
      ? row.date.toISOString().slice(0, 10)
      : null,
  };
}

// Filter data berdasarkan pengguna
function buildWhere(userId, q) {
  const where = { user_id: userId };

  if (q) {
    where.notes = {
      contains: q,
      mode: 'insensitive',
    };
  }

  return where;
}

// Tambah catatan mood
async function create(data) {
  const row = await prisma.moodEntry.create({
    data,
    select: kolom,
  });

  return mapRow(row);
}

// Ambil seluruh catatan milik pengguna
async function findAllByUser(userId, q, limit, offset) {
  const rows = await prisma.moodEntry.findMany({
    where: buildWhere(userId, q),
    orderBy: { id: 'desc' },
    take: limit,
    skip: offset,
    select: kolom,
  });

  return rows.map(mapRow);
}

// Hitung catatan pengguna
async function countByUser(userId, q) {
  return prisma.moodEntry.count({
    where: buildWhere(userId, q),
  });
}

// Cari berdasarkan ID
async function findById(id) {
  const row = await prisma.moodEntry.findUnique({
    where: { id },
    select: kolom,
  });

  return mapRow(row);
}

// Update catatan
async function update(id, data) {
  const row = await prisma.moodEntry.update({
    where: { id },
    data,
    select: kolom,
  });

  return mapRow(row);
}

// Hapus catatan
async function remove(id) {
  await prisma.moodEntry.delete({
    where: { id },
  });
}

module.exports = {
  create,
  findAllByUser,
  countByUser,
  findById,
  update,
  remove,
};
