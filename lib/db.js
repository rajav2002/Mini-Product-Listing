import pg from 'pg';

// Reuse the pool when Next.js reloads modules during development.
const pool = globalThis.productPool ?? new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
});
if (process.env.NODE_ENV !== 'production') globalThis.productPool = pool;
export default pool;
