const path = require('path');
const mysql = require('mysql2/promise'); 
const express = require('express');
const { getAllQuestionnaires, getAllPrograms, getAllDraftQuestionnaires } = require('../../assets/models/adminQueries.js');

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
// Route to render Admin_home
app.get('/Admin_home', async (req, res) => {
    try {
        const questionnaires = await getAllQuestionnaires();
        res.render('Admin_home', { questionnaires});
    } catch (error) {
        console.error("Error in Admin home route:", error.message);
        res.status(500).send('Internal Server Error');
    }
});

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

// Admin Drafts Route
app.get('/admin_drafts', async (req, res) => {
    try {
        const questionnaires = await getAllDraftQuestionnaires();
        const programs = await getAllPrograms();

        // Map programs to easily reference program names by programID
        const programMap = programs.reduce((acc, program) => {
            acc[program.programID] = program.programName;
            return acc;
        }, {});

        res.render('admin_drafts', { data: questionnaires, programs: programMap });
    } catch (error) {
        console.error("Error in admin drafts route:", error.message);
        res.status(500).send('Internal Server Error');
    }
});

app.get('/inside_survey/:title', async (req, res) => {
    const title = decodeURIComponent(req.params.title); // Decode the title from the URL

    try {
        // Query the database for the questionnaire details by title
        const [questionnaireRows] = await pool.query(
            'SELECT * FROM questionnaires WHERE title = ?',
            [title]
        );

        if (questionnaireRows.length === 0) {
            return res.status(404).send('Questionnaire not found');
        }

        const questionnaire = questionnaireRows[0];

        // Query the database for the program name
        const [programRows] = await pool.query(
            'SELECT programName FROM programs WHERE programID = ?',
            [questionnaire.programID]
        );

        const programName = programRows.length > 0 ? programRows[0].programName : 'Unknown Program';

        // Format dates
        const formattedDatePublished = questionnaire.datePublished
            ? new Date(questionnaire.datePublished).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
              })
            : '';

        const formattedExpirationDate = questionnaire.expirationDate
            ? new Date(questionnaire.expirationDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
              })
            : '';

        // Query the questions for the questionnaire
        const [questions] = await pool.query(
            'SELECT q.questionID, q.questionText, q.questionType FROM questions q JOIN questionnaires qt ON q.questionID = qt.questionID WHERE qt.title = ?',
            [title]
        );

        // For each question, fetch its choices
        const questionsWithChoices = await Promise.all(
            questions.map(async (question) => {
                const [choices] = await pool.query(
                    'SELECT choice FROM choices WHERE questionID = ?',
                    [question.questionID]
                );
                return { ...question, choices: choices.map((c) => c.choice) };
            })
        );

        // Query the respondents for the questionnaire
        const [respondents] = await pool.query(
            `SELECT r.studentID, r.responseDate, u.lastName, u.firstName 
            FROM responses r 
            INNER JOIN students s ON r.studentID = s.studentID 
            INNER JOIN users u ON s.userID = u.userID 
            WHERE r.questionnaireID = ?`,
            [questionnaire.questionnaireID]
        );

        // Render the inside_survey view
        res.render('inside_survey', {
            survey: { ...questionnaire, formattedDatePublished, formattedExpirationDate },
            programName, // Pass the program name to the view
            questions: questionsWithChoices, // Pass questions with choices to the view
            respondents // Pass the respondents to the view
        });
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).send('Server error');
    }
});

app.get('/inside_drafts/:title', async (req, res) => {
    const title = decodeURIComponent(req.params.title); // Decode the title from the URL

    try {
        // Query the database for the questionnaire details by title
        const [questionnaireRows] = await pool.query(
            'SELECT * FROM questionnaires WHERE title = ?',
            [title]
        );

        if (questionnaireRows.length === 0) {
            return res.status(404).send('Questionnaire not found');
        }

        const questionnaire = questionnaireRows[0];

        // Query the database for the program name
        const [programRows] = await pool.query(
            'SELECT programName FROM programs WHERE programID = ?',
            [questionnaire.programID]
        );

        const programName = programRows.length > 0 ? programRows[0].programName : 'Unknown Program';

        // Format dates
        const formattedDatePublished = questionnaire.datePublished
            ? new Date(questionnaire.datePublished).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
              })
            : '';

        const formattedExpirationDate = questionnaire.expirationDate
            ? new Date(questionnaire.expirationDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
              })
            : '';

        // Query the questions for the questionnaire
        const [questions] = await pool.query(
            'SELECT q.questionID, q.questionText, q.questionType FROM questions q JOIN questionnaires qt ON q.questionID = qt.questionID WHERE qt.title = ?',
            [title]
        );

        // For each question, fetch its choices
        const questionsWithChoices = await Promise.all(
            questions.map(async (question) => {
                const [choices] = await pool.query(
                    'SELECT choice FROM choices WHERE questionID = ?',
                    [question.questionID]
                );
                return { ...question, choices: choices.map((c) => c.choice) };
            })
        );

        // Render the inside_survey view
        res.render('inside_drafts', {
            survey: { ...questionnaire, formattedDatePublished, formattedExpirationDate },
            programName, // Pass the program name to the view
            questions: questionsWithChoices, // Pass questions with choices to the view
        });
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).send('Server error');
    }
});

app.get('/add_questionnaire', async (req, res) => {
    try {
        // Fetch the programs from the database
        const [programs] = await pool.query('SELECT programID, programName FROM programs');
        
        // Render the add_questionnaire page, passing the programs list
        res.render('add_questionnaire', { programs });
    } catch (error) {
        console.error("Error fetching programs:", error.message);
        res.status(500).send('Error fetching programs');
    }
});


// Start the Server
app.listen(3000, () => {
    console.log(`Server running at http://localhost:3000`);
});
