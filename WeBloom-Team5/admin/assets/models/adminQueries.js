const createConnection = require('../../backend/node/dbcon.js'); 

async function getAllQuestionnaires() {
    const query = `
        SELECT DISTINCT questionnaires.title, programs.programName, programs.programID
        FROM questionnaires
        JOIN programs ON questionnaires.programID = programs.programID
        ORDER BY 1
    `;

    try {
        const connection = await createConnection();
        const [rows] = await connection.execute(query);
        await connection.end();
        return rows;
    } catch (error) {
        console.error("Error fetching questionnaires:", error.message);
        throw error;
    }
}

async function getAllPrograms() {
    const query = `
        SELECT programID, programName
        FROM programs
    `;

    try {
        const connection = await createConnection();
        const [rows] = await connection.execute(query);
        await connection.end();
        return rows;
    } catch (error) {
        console.error("Error fetching programs:", error.message);
        throw error;
    }
}

module.exports = {
    getAllQuestionnaires,
    getAllPrograms,
};