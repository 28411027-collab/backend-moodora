
const prisma = require('../prisma');

const findAll = async (category) => {
  const whereClause = category ? { category } : {};

  return await prisma.selfCareActivity.findMany({
    where: whereClause,
    orderBy: { id: 'asc' },
  });
};

const findById = async (id) => {
  return await prisma.selfCareActivity.findUnique({
    where: { id: Number(id) },
  });
};

const create = async (data) => {
  return await prisma.selfCareActivity.create({
    data: {
      activity_title: data.activity_title,
      description: data.description || null,
      category: data.category,
      duration: Number(data.duration),
      image: data.image || null,
    },
  });
};

const update = async (id, data) => {
  return await prisma.selfCareActivity.update({
    where: { id: Number(id) },
    data: {
      activity_title: data.activity_title,
      description: data.description,
      category: data.category,
      duration: data.duration ? Number(data.duration) : undefined,
      image: data.image,
    },
  });
};

const remove = async (id) => {
  return await prisma.selfCareActivity.delete({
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
