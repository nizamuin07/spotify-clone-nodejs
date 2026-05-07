const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const conn = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'spotify_clone'
});

conn.connect((err) => {
  if (err) {
    console.error('CONNECT_ERR', err.message);
    process.exit(1);
  }
  conn.query('SHOW TABLES', (err, results) => {
    if (err) {
      console.error('QUERY_ERR', err.message);
      process.exit(1);
    }
    console.log('OK', results.length, 'tables');
    console.log(results.map(r => Object.values(r)[0]).join(', '));
    conn.end();
  });
});
