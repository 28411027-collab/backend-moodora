
const prisma = require('../prisma');

const deleteById = async (userId) => {
  return await prisma.user.delete({
    where: {
      id: Number(userId),
    },
  });
};

module.exports = {
  // pertahankan fungsi repository kamu yang sudah ada
  deleteById,
};
