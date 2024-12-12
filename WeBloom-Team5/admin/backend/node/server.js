const path = require('path');
const mysql = require('mysql2/promise');
const express = require('express');
const { getAllQuestionnaires, getAllPrograms, getAllDraftQuestionnaires, getCategories, getQuestions } = require('../../assets/models/adminQueries.js');

const app = express();
const bodyParser = require('body-parser');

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
app.use(bodyParser.json());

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

        // Render the inside_survey view
        res.render('inside_survey', {
            survey: { ...questionnaire, formattedDatePublished, formattedExpirationDate },
            programName, // Pass the program name to the view
            questions: questionsWithChoices, // Pass questions with choices to the view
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
        const questions = await getQuestions();
        const categories = await getCategories();
        const programs = await getAllPrograms();
        res.render('add_questionnaire', {
            questions: questions,
            categories: categories,
            programs: programs
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error retrieving data");
    }
});

// API route to fetch questions
app.get('/api/questions', async (req, res) => {
    try {
        const questions = await getQuestions();
        res.json(questions);
    } catch (error) {
        console.error('Error fetching questions:', error);
        res.status(500).json({ error: 'Failed to fetch questions' });
    }
});

app.post('/save-questionnaire', async (req, res) => {
    const {
        title,
        program,
        schoolYear,
        semester,
        datePublished,
        expirationDate,
        publicationStatus,
        selectedQuestions
    } = req.body;

    // Combine school year and semester into one evaluationPeriod
    const evaluationPeriod = `${schoolYear} ${semester}`;

    // Backend validation
    if (!title) {
        return res.status(400).json({ success: false, message: "The title is required." });
    }

    if (!selectedQuestions || selectedQuestions.length === 0) {
        return res.status(400).json({ success: false, message: "At least one question must be selected." });
    }

    try {
        // Step 1: Retrieve the latest questionnaireID
        const [latestIDResult] = await pool.execute(`
            SELECT MAX(questionnaireID) AS latestID FROM questionnaires
        `);
        const latestID = latestIDResult[0].latestID || 0; // If no questionnaires, start from 0
        const newQuestionnaireID = latestID + 1; // Increment by 1 for the new ID

        // Step 2: Insert into the database
        const values = selectedQuestions.map(questionID => [
            newQuestionnaireID,
            title,
            questionID,
            program,
            evaluationPeriod,
            publicationStatus,
            expirationDate || null, // Insert expirationDate or NULL
            datePublished || null // Insert datePublished or NULL
        ]);

        // Insert the questionnaire and questions into the database
        if (values.length > 0) {
            await pool.query(`
                INSERT INTO questionnaires 
                (questionnaireID, title, questionID, programID, evaluationPeriod, publicationStatus, expirationDate, datePublished) 
                VALUES ?
            `, [values]);
        }

        res.json({ success: true });
    } catch (error) {
        console.error('Error saving questionnaire:', error);
        res.status(500).json({ success: false, message: 'Error saving questionnaire' });
    }
});


app.get('/api/available-questions/:questionnaireID', async (req, res) => {
    const questionnaireID = req.params.questionnaireID;

    try {
        // Fetch existing question IDs from the questionnaire
        const [existingQuestions] = await pool.query(
            'SELECT questionID FROM questionnaires WHERE questionnaireID = ?',
            [questionnaireID]
        );

        const existingQuestionIDs = existingQuestions.map(q => q.questionID);

        // Fetch questions not yet added to the draft
        const [availableQuestions] = await pool.query(
            `SELECT questionID, questionText 
             FROM questions 
             WHERE questionID NOT IN (?)`,
            [existingQuestionIDs.length ? existingQuestionIDs : [0]] // Avoid empty IN clause
        );

        res.json(availableQuestions);
    } catch (error) {
        console.error('Error fetching available questions:', error);
        res.status(500).send('Internal server error');
    }
});


// API route to save selected questions
app.post('/api/add-questions', async (req, res) => {
    const { questionnaireID, selectedQuestionIDs } = req.body;

    if (!questionnaireID || !selectedQuestionIDs || selectedQuestionIDs.length === 0) {
        return res.status(400).json({ success: false, message: 'Invalid input' });
    }

    try {
        // Prepare the values to insert into the questionnaires table
        const values = selectedQuestionIDs.map(questionID => [
            questionnaireID,
            questionID
        ]);

        // Insert selected questions into the questionnaire draft
        await pool.query(
            `INSERT INTO questionnaires (questionnaireID, questionID) 
             VALUES ?`,
            [values]
        );

        res.json({ success: true });
    } catch (error) {
        console.error('Error adding questions:', error);
        res.status(500).json({ success: false, message: 'Failed to add questions' });
    }
});
// Start the Server
app.listen(3000, () => {
    console.log(`Server running at http://localhost:3000`);
});
