import sql from 'mssql';
import { config } from '../../config/env.js';

let poolPromise;

/**
 * Returns a shared, lazily-created connection pool. The pool connects on
 * first use so importing modules never triggers a DB connection (keeps the
 * app importable for tooling/tests without a live database).
 */
export function getPool() {
  if (!poolPromise) {
    poolPromise = new sql.ConnectionPool({
      server: config.db.server,
      port: config.db.port,
      database: config.db.database,
      user: config.db.user,
      password: config.db.password,
      options: {
        encrypt: config.db.encrypt,
        trustServerCertificate: config.db.trustServerCertificate,
      },
      pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
    })
      .connect()
      .catch((err) => {
        // Reset so the next call can retry instead of caching a rejected promise.
        poolPromise = undefined;
        throw err;
      });
  }
  return poolPromise;
}

export async function closePool() {
  if (poolPromise) {
    const pool = await poolPromise;
    await pool.close();
    poolPromise = undefined;
  }
}

export { sql };
