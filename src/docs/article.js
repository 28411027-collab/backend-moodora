function sukses(description, data) {
  return {
    description,
    content: {
      'application/json': {
        example: { status: 'success', data },
      },
    },
  };
}

function gagal(message, code) {
  return {
    description: message,
    content: {
      'application/json': {
        example: { error: { message, code } },
      },
    },
  };
}

const butuhToken = [{ bearerAuth: [] }];
const tokenSalah = gagal('token tidak valid', 'UNAUTHORIZED');

const sampleArticle = {
  id: 1,
  title: 'Cara Mengatasi Stres Kuliah',
  content: 'Isi lengkap artikel mengenai manajemen stres...',
  category: 'Kesehatan Mental',
  created_at: '2026-12-10T10:00:00.000Z',
};

module.exports = {
  tag: {
    name: 'Article',
    description: 'Artikel edukasi kesehatan mental',
  },

  paths: {
    '/articles': {
      get: {
        tags: ['Article'],
        summary: 'Ambil semua artikel',
        security: butuhToken,
        parameters: [
          {
            name: 'category',
            in: 'query',
            required: false,
            schema: {
              type: 'string',
              example: 'Kesehatan Mental',
            },
          },
        ],
        responses: {
          200: sukses('Daftar artikel', [sampleArticle]),
          401: tokenSalah,
        },
      },
    },
  },
};
