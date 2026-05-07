const fs = require('fs');
const path = require('path');
const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const dbName = process.env.DB_NAME || 'spotify_clone';
const dbHost = process.env.DB_HOST || 'localhost';
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbPort = process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306;

const sqlFile = path.join(__dirname, 'database', 'schema.sql');
const sql = fs.readFileSync(sqlFile, 'utf8')
  .replace(/CREATE DATABASE IF NOT EXISTS \w+;/i, `CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`)
  .replace(/USE \w+;/i, `USE \`${dbName}\`;`);

const connection = mysql.createConnection({
  host: dbHost,
  port: dbPort,
  user: dbUser,
  password: dbPassword,
  multipleStatements: true
});

connection.connect((err) => {
  if (err) {
    console.error('MySQL connect error:', err.message);
    process.exit(1);
  }
  connection.query(sql, (err) => {
    if (err) {
      console.error('Schema import error:', err.message);
      process.exit(1);
    }
    console.log(`Schema initialized successfully in database '${dbName}'.`);
    connection.end();
  });
});
