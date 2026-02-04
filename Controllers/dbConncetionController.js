// Database configuration
/* exports.dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'ecom_db',
  };
 */

/* const { Pool } = require('pg');
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'sales_force',
  password: 'postgres',
  port: 5432,
});
 */


const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'test'
});
 
module.exports = { pool };