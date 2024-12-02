const path = require('path');
const mysql = require('mysql2/promise'); 
const express = require('express');
const { getAllQuestionnaires, getAllPrograms } = require('../../assets/models/adminQueries.js');

const app = express();

// MySQL Pool Configuration
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'webloom',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

app.use('/admin/assets', express.static(path.join(__dirname, '../../assets')));


// Middleware
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../../view'));  

// Routes
app.get('/questionnaires', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM questionnaires');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Database error');
    }
});

app.post('/questionnaires', async (req, res) => {
    const { title, description } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO questionnaires (title, description) VALUES (?, ?)',
            [title, description]
        );
        res.status(201).json({ id: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).send('Database error');
    }
});

// Admin Survey Route
app.get('/admin_survey', async (req, res) => {
    try {
        const questionnaires = await getAllQuestionnaires();
        const programs = await getAllPrograms();

        // Map programs to easily reference program names by programID
        const programMap = programs.reduce((acc, program) => {
            acc[program.programID] = program.programName;
            return acc;
        }, {});

        res.render('admin_survey', { data: questionnaires, programs: programMap });
    } catch (error) {
        console.error("Error in admin survey route:", error.message);
        res.status(500).send('Internal Server Error');
    }
});

// Start the Server
app.listen(3000, () => {
    console.log(`Server running at http://localhost:3000`);
});
