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
const notFound = gagal('Aktivitas self-care tidak ditemukan', 'NOT_FOUND');
const badRequest = gagal(
  'Judul aktivitas, kategori, dan durasi wajib diisi',
  'BAD_REQUEST'
);

const idParam = [
  {
    name: 'id',
    in: 'path',
    required: true,
    schema: { type: 'integer', example: 1 },
  },
];

const sampleActivity = {
  id: 1,
  activity_title: 'Meditasi Pernapasan',
  description: 'Duduk tenang dan fokus pada napas selama 10 menit',
  category: 'Relaksasi',
  duration: 10,
  image: 'https://example.com/meditasi.jpg',
};

const activityBody = {
  type: 'object',
  required: ['activity_title', 'category', 'duration'],
  properties: {
    activity_title: {
      type: 'string',
      example: 'Meditasi Pernapasan',
    },
    description: {
      type: 'string',
      nullable: true,
      example: 'Fokus pada napas selama 10 menit',
    },
    category: {
      type: 'string',
      example: 'Relaksasi',
    },
    duration: {
      type: 'integer',
      minimum: 1,
      example: 10,
    },
    image: {
      type: 'string',
      nullable: true,
      example: 'https://example.com/meditasi.jpg',
    },
  },
};

module.exports = {
  tag: {
    name: 'Self-Care Activity',
    description: 'Daftar aktivitas self-care',
  },

  paths: {
    '/self-care-activities': {
      get: {
        tags: ['Self-Care Activity'],
        summary: 'Ambil semua aktivitas self-care',
        security: butuhToken,
        parameters: [
          {
            name: 'category',
            in: 'query',
            required: false,
            schema: { type: 'string', example: 'Relaksasi' },
          },
        ],
        responses: {
          200: sukses('Daftar aktivitas', [sampleActivity]),
          401: tokenSalah,
        },
      },
      post: {
        tags: ['Self-Care Activity'],
        summary: 'Tambah aktivitas self-care',
        security: butuhToken,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: activityBody,
              example: {
                activity_title: 'Meditasi Pernapasan',
                description: 'Fokus pada napas selama 10 menit',
                category: 'Relaksasi',
                duration: 10,
                image: 'https://example.com/meditasi.jpg',
              },
            },
          },
        },
        responses: {
          201: sukses('Aktivitas berhasil ditambahkan', sampleActivity),
          400: badRequest,
          401: tokenSalah,
        },
      },
    },

    '/self-care-activities/{id}': {
      get: {
        tags: ['Self-Care Activity'],
        summary: 'Lihat detail aktivitas self-care',
        security: butuhToken,
        parameters: idParam,
        responses: {
          200: sukses('Detail aktivitas', sampleActivity),
          401: tokenSalah,
          404: notFound,
        },
      },
    },
  },
};
