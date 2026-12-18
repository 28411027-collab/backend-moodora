const articleRepository = require('../repositories/articleRepository');

const getAllArticles = async (category) => {
  return await articleRepository.findAll(category);
};

const getArticleById = async (id) => {
  const article = await articleRepository.findById(id);
  if (!article) {
    const error = new Error('Artikel tidak ditemukan');
    error.statusCode = 404;
    throw error;
  }
  return article;
};

const createArticle = async (data) => {
  if (!data.title || !data.content || !data.category) {
    const error = new Error('Title, content, dan category wajib diisi');
    error.statusCode = 400;
    throw error;
  }
  return await articleRepository.create(data);
};

const updateArticle = async (id, data) => {
  await getArticleById(id);
  return await articleRepository.update(id, data);
};

const deleteArticle = async (id) => {
  await getArticleById(id);
  return await articleRepository.remove(id);
};

module.exports = {
  getAllArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
};