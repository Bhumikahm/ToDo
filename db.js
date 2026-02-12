const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'ballast.proxy.rlwy.net',
  user: 'root',
  password: 'QoekpAmrPmTQNUFXkqDbhDEHxiacGuWG',
  database: 'railway',
  port: 59957,
  ssl: {
    rejectUnauthorized: false
  }
});

module.exports = pool;
