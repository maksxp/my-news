const dotenv = require('dotenv');
const path = require('path');

if (process.env.NODE_ENV === 'production') {
  dotenv.config({ path: path.resolve(__dirname, '../.production.env') });
}

if (process.env.NODE_ENV === 'development') {
  dotenv.config({ path: path.resolve(__dirname, '../.development.env') });
}

module.exports = {
  development: {
    username: process.env.POSTGRES_USER || 'root',
    password: process.env.POSTGRES_PASSWORD || null,
    database: process.env.POSTGRES_DB || 'database_development',
    host: process.env.POSTGRES_HOST || '127.0.0.1',
    dialect: 'postgres',
    port: process.env.POSTGRES_PORT || 5432
  },
  production: {
    username: process.env.POSTGRES_USER || 'root',
    password: process.env.POSTGRES_PASSWORD || null,
    database: process.env.POSTGRES_DB || 'database_production',
    host: process.env.POSTGRES_HOST || '127.0.0.1',
    dialect: 'postgres',
    port: process.env.POSTGRES_PORT || 5432
  }
};
