const { Pool } = require('pg');

const connUrl = new URL(process.env.DB_CONNECTION_STRING);
const pool = new Pool({
  host: connUrl.hostname,
  port: connUrl.port || 5432,
  database: connUrl.pathname.replace('/', ''),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

const fs = require('fs');
const path = require('path');

// Test the connection immediately on startup
pool.query('SELECT 1')
  .then(async () => {
    console.log('Successfully connected to local PostgreSQL database');
    try {
        const schemaPath = path.join(__dirname, '../../sqlschema.sql');
        if (fs.existsSync(schemaPath)) {
            let schemaSql = fs.readFileSync(schemaPath, 'utf8');
            // Safe initialization
            schemaSql = schemaSql.replace(/CREATE TABLE /g, 'CREATE TABLE IF NOT EXISTS ');
            await pool.query(schemaSql);
            console.log('Database schema successfully initialized/verified');
        } else {
            console.warn('sqlschema.sql not found, skipping schema initialization.');
        }
    } catch (err) {
        console.error('Error defining database schema:', err.message);
    }
  })
  .catch((err) => {
    console.error('Error connecting to local PostgreSQL database:', err.message);
  });

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
  insertQuery: (table, payload) => {
      const keys = Object.keys(payload).filter(k => /^[a-zA-Z0-9_]+$/.test(k));
      const values = keys.map(k => payload[k]);
      const placeholders = keys.map((_, i) => `$${i + 1}`);
      const text = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING *`;
      return { text, values };
  },
  updateQuery: (table, payload, idColumn, idValue) => {
      const keys = Object.keys(payload).filter(k => /^[a-zA-Z0-9_]+$/.test(k));
      const values = keys.map(k => payload[k]);
      const setStrings = keys.map((k, i) => `${k} = $${i + 1}`);
      const text = `UPDATE ${table} SET ${setStrings.join(', ')} WHERE ${idColumn} = $${keys.length + 1} RETURNING *`;
      values.push(idValue);
      return { text, values };
  }
};
