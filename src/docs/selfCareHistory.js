
function jsonBody(properties, required = Object.keys(properties)) {
  return {
    required: true,
    content: {
      'application/json': {
        schema: { type: 'object', required, properties },
      },
    },
  };
}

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
const notFound = gagal('Riwayat self-care tidak ditemukan', 'NOT_FOUND');

const idParam = [
  {
    name: 'id',
    in: 'path',
    required: true,
    schema: { type: 'integer', example: 1 },
  },
];

const sampleHistory = {
  id: 1,
  user_id: 1,
  activity_id: 1,
  completed_date: '2026-12-10T10:30:00.000Z',
  status: 'completed',
  activity: {
    id: 1,
    activity_title: 'Meditasi Pernapasan',
    category: 'Relaksasi',
    duration: 10,
    image: 'https://example.com/meditasi.jpg',
  },
};

module.exports = {
  tag: {
    name: 'Self-Care History',
    description: 'Riwayat self-care user',
  },

  paths: {
    '/self-care-histories': {
      get: {
        tags: ['Self-Care History'],
        summary: 'Lihat riwayat self-care milik sendiri',
        security: butuhToken,
        responses: {
          200: sukses('Daftar riwayat self-care', [sampleHistory]),
          401: tokenSalah,
        },
      },

      post: {
        tags: ['Self-Care History'],
        summary: 'Catat aktivitas self-care yang selesai',
        security: butuhToken,
        requestBody: jsonBody(
          {
            activity_id: {
              type: 'integer',
              example: 1,
            },
          },
          ['activity_id']
        ),
        responses: {
          201: sukses('Riwayat dicatat', sampleHistory),
          400: gagal('activity_id wajib diisi', 'BAD_REQUEST'),
          401: tokenSalah,
          404: gagal(
            'Aktivitas self-care tidak ditemukan',
            'NOT_FOUND'
          ),
        },
      },
    },

    '/self-care-histories/{id}': {
      delete: {
        tags: ['Self-Care History'],
        summary: 'Hapus riwayat self-care',
        security: butuhToken,
        parameters: idParam,
        responses: {
          200: sukses('Riwayat dihapus', null),
          401: tokenSalah,
          403: gagal(
            'Tidak memiliki akses untuk menghapus riwayat ini',
            'FORBIDDEN'
          ),
          404: notFound,
        },
      },
    },
  },
};