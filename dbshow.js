const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();
console.log('DB_HOST', process.env.DB_HOST);
console.log('DB_USER', process.env.DB_USER);
console.log('DB_PASSWORD', process.env.DB_PASSWORD ? '***' : '(empty)');
console.log('DB_NAME', process.env.DB_NAME);
console.log('DB_PORT', process.env.DB_PORT);

const conn = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || ''
});

conn.connect((err) => {
  if (err) {
    console.error('CONNECT_ERR', err.message);
    process.exit(1);
  }
  conn.query('SHOW DATABASES', (err, results) => {
    if (err) {
      console.error('QUERY_ERR', err.message);
      process.exit(1);
    }
    console.log('DATABASES:');
    results.forEach((row) => console.log(Object.values(row)[0]));
    conn.end();
  });
});
