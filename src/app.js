
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

const swaggerSpec = require('./docs/swagger');
const { requireAuth } = require('./middleware/auth');
const { loginLimiter } = require('./middleware/rateLimit');
const { errorHandler } = require('./middleware/errorHandler');

const authHandler = require('./handlers/authHandler');
const catatanMoodHandler = require('./handlers/catatanMoodHandler');
const moodHandler = require('./handlers/moodHandler');
const articleHandler = require('./handlers/articleHandler');
const selfCareActivityHandler = require('./handlers/selfCareActivityHandler');
const selfCareHistoryHandler = require('./handlers/selfCareHistoryHandler');

const app = express();

app.use(cors());
app.use(express.json());

// Auth
app.post('/api/auth/register', authHandler.register);
app.post('/api/auth/login', loginLimiter, authHandler.login);

// Profile (butuh login)
app.get('/api/profile', requireAuth, authHandler.profile);
app.put('/api/profile', requireAuth, authHandler.updateProfile);
app.put('/api/profile/password', requireAuth, authHandler.updatePassword);
app.delete('/api/profile', requireAuth, authHandler.deleteProfile);

// Catatan Mood
app.get('/api/catatan-mood', requireAuth, catatanMoodHandler.list);
app.get('/api/catatan-mood/:id', requireAuth, catatanMoodHandler.detail);
app.post('/api/catatan-mood', requireAuth, catatanMoodHandler.create);
app.put('/api/catatan-mood/:id', requireAuth, catatanMoodHandler.update);
app.delete('/api/catatan-mood/:id', requireAuth, catatanMoodHandler.remove);

// Master Mood
app.get('/api/moods', requireAuth, moodHandler.list);
app.get('/api/moods/:id', requireAuth, moodHandler.detail);
app.post('/api/moods', requireAuth, moodHandler.create);
app.put('/api/moods/:id', requireAuth, moodHandler.update);
app.delete('/api/moods/:id', requireAuth, moodHandler.remove);

// Articles (sesuai tabel: hanya GET daftar artikel)
app.get('/api/articles', requireAuth, articleHandler.list);

// Self-Care Activities (sesuai tabel: POST, GET daftar, GET detail)
app.post('/api/self-care-activities', requireAuth, selfCareActivityHandler.create);
app.get('/api/self-care-activities', requireAuth, selfCareActivityHandler.list);
app.get('/api/self-care-activities/:id', requireAuth, selfCareActivityHandler.detail);

// Self-Care History
app.get('/api/self-care-histories', requireAuth, selfCareHistoryHandler.list);
app.post('/api/self-care-histories', requireAuth, selfCareHistoryHandler.create);
app.delete('/api/self-care-histories/:id', requireAuth, selfCareHistoryHandler.remove);

// Health check
app.get('/healthz', (req, res) => res.sendStatus(200));

// Dokumentasi Swagger
app.get('/swagger/index.html', (req, res) => res.redirect('/swagger/'));
app.use(
  '/swagger',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    swaggerOptions: { persistAuthorization: true },
  }),
);

// Error handler harus paling terakhir
app.use(errorHandler);

module.exports = app;
