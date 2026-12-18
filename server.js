const app = require('./src/app');
const config = require('./src/config');
const pool = require('./src/db');

async function main() {
  try {
    await pool.query('SELECT 1');
    console.log('Berhasil terhubung ke PostgreSQL');
  } catch (err) {
    console.error('Gagal konek ke database:', err.message);
    process.exit(1);
  }

  const server = app.listen(config.port, () => {
    console.log(`Server berjalan di port ${config.port}`);
  });

  function shutdown() {
    server.close(() => pool.end(() => process.exit(0)));
  }

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main();