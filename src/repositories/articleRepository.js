
const prisma = require('../prisma');

const findAll = async (category) => {
  const whereClause = category ? { category } : {};

  return await prisma.article.findMany({
    where: whereClause,
    orderBy: { created_at: 'desc' },
  });
};

const findById = async (id) => {
  return await prisma.article.findUnique({
    where: { id: Number(id) },
  });
};

const create = async (data) => {
  return await prisma.article.create({
    data: {
      title: data.title,
      content: data.content,
      category: data.category,
    },
  });
};

const update = async (id, data) => {
  return await prisma.article.update({
    where: { id: Number(id) },
    data: {
      title: data.title,
      content: data.content,
      category: data.category,
    },
  });
};

const remove = async (id) => {
  return await prisma.article.delete({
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
