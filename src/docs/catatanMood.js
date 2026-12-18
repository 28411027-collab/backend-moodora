const crudDocs = require('./crud');

module.exports = crudDocs({
  tag: 'Catatan Mood',
  path: 'catatan-mood',
  properties: {
    mood_id: {
      type: 'integer',
      minimum: 1,
      example: 1,
      description: 'ID master mood dari endpoint /moods',
    },
    intensity: {
      type: 'integer',
      minimum: 1,
      maximum: 5,
      example: 4,
    },
    date: {
      type: 'string',
      format: 'date',
      example: '2026-12-17',
    },
    notes: {
      type: 'string',
      nullable: true,
      example: 'Presentasi berjalan lancar',
    },
  },
  required: ['mood_id', 'intensity', 'date'],
});
