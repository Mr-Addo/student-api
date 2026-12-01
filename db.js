const {Pool} = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {rejectUnauthorized: false}
})

pool.query('SELECT NOW()', (err, res) => {
    if(err){
        console.error('Error connecting to the database!');
    } else{
        console.log('Database connected successfully!');
    }
})

module.exports = pool;