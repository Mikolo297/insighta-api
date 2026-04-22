const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS profiles (
      id                   TEXT PRIMARY KEY,
      name                 VARCHAR NOT NULL UNIQUE,
      gender               VARCHAR,
      gender_probability   FLOAT,
      sample_size          INTEGER,
      age                  INT,
      age_group            VARCHAR,
      country_id           VARCHAR(2),
      country_name         VARCHAR,
      country_probability  FLOAT,
      created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_profiles_gender       ON profiles(gender);
    CREATE INDEX IF NOT EXISTS idx_profiles_age_group    ON profiles(age_group);
    CREATE INDEX IF NOT EXISTS idx_profiles_country_id   ON profiles(country_id);
    CREATE INDEX IF NOT EXISTS idx_profiles_age          ON profiles(age);
    CREATE INDEX IF NOT EXISTS idx_profiles_created_at   ON profiles(created_at);
  `);
  console.log('Database ready');
}

initDB().catch(err => console.error('DB init failed:', err.message));

module.exports = pool;
