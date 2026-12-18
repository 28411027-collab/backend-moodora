const articleService = require('../services/articleService');

const list = async (req, res, next) => {
  try {
    const articles = await articleService.getAllArticles(req.query.category);
    res.status(200).json({ status: 'success', data: articles });
  } catch (error) {
    next(error);
  }
};

const detail = async (req, res, next) => {
  try {
    const article = await articleService.getArticleById(req.params.id);
    res.status(200).json({ status: 'success', data: article });
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const newArticle = await articleService.createArticle(req.body);
    res.status(201).json({ status: 'success', message: 'Artikel berhasil ditambahkan', data: newArticle });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const updatedArticle = await articleService.updateArticle(req.params.id, req.body);
    res.status(200).json({ status: 'success', message: 'Artikel berhasil diperbarui', data: updatedArticle });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await articleService.deleteArticle(req.params.id);
    res.status(200).json({ status: 'success', message: 'Artikel berhasil dihapus' });
  } catch (error) {
    next(error);
  }
};

module.exports = { list, detail, create, update, remove };