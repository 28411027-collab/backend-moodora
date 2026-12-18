
const prisma = require('../prisma');

const findByUserId = async (userId) => {
  return await prisma.selfCareHistory.findMany({
    where: { user_id: Number(userId) },
    include: {
      activity: {
        select: {
          id: true,
          activity_title: true,
          category: true,
          duration: true,
          image: true,
        },
      },
    },
    orderBy: { completed_date: 'desc' },
  });
};

const findById = async (id) => {
  return await prisma.selfCareHistory.findUnique({
    where: { id: Number(id) },
    include: {
      activity: true,
    },
  });
};

const create = async (data) => {
  return await prisma.selfCareHistory.create({
    data: {
      user_id: Number(data.user_id),
      activity_id: Number(data.activity_id),
      status: data.status || 'completed',
    },
    include: {
      activity: true,
    },
  });
};

const remove = async (id) => {
  return await prisma.selfCareHistory.delete({
    where: { id: Number(id) },
  });
};

module.exports = {
  findByUserId,
  findById,
  create,
  remove,
};
