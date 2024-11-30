const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors()); 

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', 
    password: '', 
    database: 'webloom'
});

db.connect(err => {
    if (err) return console.error('Database connection failed:', err.stack);
    console.log('Connected to the database.');
});

app.listen( 3000, () => console.log(`Server is running on http://localhost:${3000}`));
