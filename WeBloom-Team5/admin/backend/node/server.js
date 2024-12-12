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

// New Route for Saving Questionnaires
app.post('/save-questionnaire', async (req, res) => {
    const {
        title,
        program,
        semester,
        evaluationPeriod,
        expiryDate,
        publicationStatus,
        questions
    } = req.body;

    try {
        // Get the last questionnaire ID and increment it
        const [result] = await pool.query('SELECT MAX(questionnaireID) AS lastID FROM questionnaires');
        const newQuestionnaireID = result[0].lastID + 1;

        // Insert questionnaire data into the questionnaires table
        const questionnaireData = {
            questionnaireID: newQuestionnaireID,
            title,
            programID: program,
            evalautionPeriod: evaluationPeriod,
            publicationStatus: publicationStatus,
            expirationDate: expiryDate
        };

        // Insert the questionnaire
        await pool.query('INSERT INTO questionnaires SET ?', questionnaireData);

        // Insert selected questions into the questionnaires_questions junction table
        const questionInserts = questions.map(questionID => {
            return pool.query(
                'INSERT INTO questionnaires_questions (questionnaireID, questionID) VALUES (?, ?)',
                [newQuestionnaireID, questionID]
            );
        });

        // Wait for all question insertions to complete
        await Promise.all(questionInserts);

        // Return success response
        res.json({ success: true, message: 'Questionnaire saved successfully' });

    } catch (err) {
        console.error('Error saving questionnaire:', err);
        res.status(500).json({ success: false, message: 'Error saving questionnaire' });
    }
});

//Route for edit delete survey
app.get('/editDeleteSurvey', async (req, res) => {
    try {
        const [questionnaires] = await pool.query('SELECT * FROM questionnaires');
        const [questions] = await pool.query('SELECT * FROM questions');
        const questionsWithChoices = await Promise.all(
            questions.map(async (question) => {
                const [choices] = await pool.query(
                    'SELECT choice FROM choices WHERE questionID = ?',
                    [question.questionID]
                );
                return { ...question, choices: choices.map(c => c.choice) };
            })
        );
        const successMessage = req.query.success || ''; 
        res.render('editDeleteSurvey', { questionnaires, questions: questionsWithChoices, successMessage });
    } catch (error) {
        console.error('Error fetching surveys or questions:', error);
        res.status(500).send('Server Error: Unable to fetch survey data');
    }
});

app.post('/addQuestion', async (req, res) => {
    const { category_id, type, question, choices } = req.body;
    if (!category_id || !type || !question || !choices) {
        return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    try {

        const [result] = await pool.query(
            'INSERT INTO questions (categoryID, questionType, questionText) VALUES (?, ?, ?)',
            [category_id, type, question]
        );
        const questionID = result.insertId;
        const choicesArray = choices.split(',').map(choice => choice.trim());
        for (const choice of choicesArray) {
            await pool.query(
                'INSERT INTO choices (questionID, choice) VALUES (?, ?)',
                [questionID, choice]
            );
        }

        res.json({ success: true, message: 'Question added successfully!' });
    } catch (error) {
        console.error('Error adding question:', error.message);
        res.status(500).json({ success: false, message: 'Failed to add the question. Please try again.' });
    }
});

app.get('/searchQuestions', async (req, res) => {
    const searchQuery = req.query.search.toLowerCase();
    try {
        const [questions] = await pool.query('SELECT * FROM questions');
        const questionsWithChoices = await Promise.all(questions.map(async (question) => {
            const [choices] = await pool.query('SELECT choice FROM choices WHERE questionID = ?', [question.questionID]);
            return { ...question, choices: choices.map(c => c.choice) };
        }));

        const filteredQuestions = questionsWithChoices.filter(q =>
            q.questionText.toLowerCase().includes(searchQuery) ||
            q.choices.some(choice => choice.toLowerCase().includes(searchQuery))
        );
        res.json(filteredQuestions);
    } catch (error) {
        console.error('Error fetching questions:', error);
        res.status(500).json({ error: 'Failed to fetch questions' });
    }
});

app.delete('/deleteQuestion/:questionID', async (req, res) => {
    const questionID = req.params.questionID;
    try {
        const resultChoices = await pool.query('DELETE FROM choices WHERE questionID = ?', [questionID]);
        const resultQuestion = await pool.query('DELETE FROM questions WHERE questionID = ?', [questionID]);
        if (resultQuestion.affectedRows > 0) {
            return res.json({ success: true, message: 'Question and related entries deleted successfully!' });
        } else {
            return res.status(404).json({ success: false, message: 'Question not found or already deleted' });
        }
    } catch (err) {
        console.error('Error during deletion process:', err);
        return res.status(500).json({ success: false, message: 'An error occurred during the deletion process' });
    }
});



app.post('/editQuestion/:questionID', async (req, res) => {
    const { questionID } = req.params;
    const { categoryID, type, questionText, choices } = req.body;
    try {
        await pool.query(
            'UPDATE questions SET categoryID = ?, questionType = ?, questionText = ? WHERE questionID = ?',
            [categoryID, type, questionText, questionID]
        );

        await pool.query('DELETE FROM choices WHERE questionID = ?', [questionID]);
        const choicesArray = choices.split(',').map(choice => choice.trim());
        for (const choice of choicesArray) {
            await pool.query(
                'INSERT INTO choices (questionID, choice) VALUES (?, ?)',
                [questionID, choice]
            );
        }

        res.redirect('/editDeleteSurvey?success=Question+updated+successfully');
    } catch (error) {
        console.error('Error editing question:', error.message);
        res.status(500).json({ success: false, message: 'Error editing question' });
    }
});

app.get('/getQuestionDetails/:questionID', async (req, res) => {
    const { questionID } = req.params;
    try {
        const [question] = await pool.query('SELECT * FROM questions WHERE questionID = ?', [questionID]);
        const [choices] = await pool.query('SELECT choice FROM choices WHERE questionID = ?', [questionID]);

        if (question) {
            res.json({
                categoryID: question.categoryID,
                type: question.questionType,
                questionText: question.questionText,
                choices: choices.map(choice => choice.choice)
            });
        } else {
            res.status(404).json({ message: 'Question not found' });
        }
    } catch (error) {
        console.error('Error fetching question details:', error.message);
        res.status(500).json({ message: 'Error fetching question details' });
    }
});

// Start the Server
app.listen(3000, () => {
    console.log(`Server running at http://localhost:3000`);
});
