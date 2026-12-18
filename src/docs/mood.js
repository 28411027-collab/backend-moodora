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
  return { description, content: { 'application/json': { example: { status: 'success', data } } } };
}

function gagal(message, code) {
  return { description: message, content: { 'application/json': { example: { error: { message, code } } } } };
}

const butuhToken = [{ bearerAuth: [] }];
const tokenSalah = gagal('token tidak valid', 'UNAUTHORIZED');
const notFound = gagal('Data mood tidak ditemukan', 'NOT_FOUND');

const idParam = [{ name: 'id', in: 'path', required: true, schema: { type: 'integer', example: 1 } }];
const sampleMood = { id: 1, emotion: 'Bahagia', emoji: '😊', description: 'Merasa senang dan bersemangat' };

const bodyProps = {
  emotion: { type: 'string', maxLength: 50, example: 'Bahagia' },
  emoji: { type: 'string', maxLength: 20, example: '😊' },
  description: { type: 'string', example: 'Merasa senang dan bersemangat' },
};

module.exports = {
  tag: { name: 'Mood', description: 'Master data emosi & emoji' },
  paths: {
    '/moods': {
      get: {
        tags: ['Mood'],
        summary: 'Ambil semua data mood',
        security: butuhToken,
        responses: { 200: sukses('Daftar mood', [sampleMood]), 401: tokenSalah },
      },
      post: {
        tags: ['Mood'],
        summary: 'Tambah master mood baru',
        security: butuhToken,
        requestBody: jsonBody(bodyProps, ['emotion', 'emoji']),
        responses: {
          201: sukses('Mood ditambahkan', sampleMood),
          400: gagal('Emotion dan emoji wajib diisi', 'BAD_REQUEST'),
          401: tokenSalah,
        },
      },
    },
    '/moods/{id}': {
      get: {
        tags: ['Mood'],
        summary: 'Lihat detail mood',
        security: butuhToken,
        parameters: idParam,
        responses: { 200: sukses('Detail mood', sampleMood), 401: tokenSalah, 404: notFound },
      },
      put: {
        tags: ['Mood'],
        summary: 'Ubah data mood',
        security: butuhToken,
        parameters: idParam,
        requestBody: jsonBody(bodyProps, []),
        responses: { 200: sukses('Mood diperbarui', sampleMood), 401: tokenSalah, 404: notFound },
      },
      delete: {
        tags: ['Mood'],
        summary: 'Hapus data mood',
        security: butuhToken,
        parameters: idParam,
        responses: { 200: sukses('Mood dihapus', null), 401: tokenSalah, 404: notFound },
      },
    },
  },
};