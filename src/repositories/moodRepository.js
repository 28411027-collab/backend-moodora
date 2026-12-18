const prisma = require('../prisma');

const findAll = async () => {
  return await prisma.mood.findMany({
    orderBy: { id: 'asc' },
  });
};

const findById = async (id) => {
  return await prisma.mood.findUnique({
    where: { id: Number(id) },
  });
};

const create = async (data) => {
  return await prisma.mood.create({
    data: {
      emotion: data.emotion,
      emoji: data.emoji,
      description: data.description || null,
    },
  });
};

const update = async (id, data) => {
  return await prisma.mood.update({
    where: { id: Number(id) },
    data: {
      emotion: data.emotion,
      emoji: data.emoji,
      description: data.description,
    },
  });
};

const remove = async (id) => {
  return await prisma.mood.delete({
    where: { id: Number(id) },
  });
};

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};