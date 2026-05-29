import { createApp } from './app.js';
import { config } from './config/env.js';
import { getPool, closePool } from './infrastructure/database/connection.js';

const app = createApp();

const server = app.listen(config.port, async () => {
  console.log(`PharmaTrack API listening on http://localhost:${config.port}`);
  try {
    await getPool();
    console.log(`Connected to SQL Server database "${config.db.database}" at ${config.db.server}`);
  } catch (err) {
    console.error('WARNING: could not connect to the database at startup.');
    console.error(`  ${err.message}`);
    console.error('  The server is running; check your .env DB settings. It will retry on the next request.');
  }
});

async function shutdown(signal) {
  console.log(`\n${signal} received, shutting down...`);
  await closePool().catch(() => {});
  server.close(() => process.exit(0));
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => shutdown(signal));
}
