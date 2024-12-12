
function setSchoolYear() {
    const currentYear = new Date().getFullYear();
    document.getElementById("school-year").value = `AY ${currentYear}-${currentYear + 1}`;
}
let selectedQuestions = new Set();

function openModal() {
    // Create dimming overlay
    let overlay = document.createElement('div');
    overlay.classList.add('modal-overlay');
    document.body.appendChild(overlay);

    // Show the modal
    document.getElementById('question-modal').style.display = 'block';

    // Close the modal when the overlay is clicked
    overlay.addEventListener('click', closeModal);
}

function closeModal() {
    // Hide the modal
    document.getElementById('question-modal').style.display = 'none';

    // Remove the overlay
    const overlay = document.querySelector('.modal-overlay');
    if (overlay) {
        overlay.remove();
    }
}



function filterQuestions() {
    const categoryFilter = document.getElementById('filter-category').value;
    const questionItems = document.querySelectorAll('.question-item');

    questionItems.forEach(item => {
        const questionCategory = item.getAttribute('data-category-id');
        if (categoryFilter === 'all' || questionCategory === categoryFilter) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

function handleQuestionSelection(questionID) {
    if (selectedQuestions.has(questionID)) {
        selectedQuestions.delete(questionID);
    } else {
        selectedQuestions.add(questionID);
    }
}

let questions = []; // Declare a global variable for questions

async function fetchQuestions() {
    try {
        const response = await fetch('/api/questions'); // Replace with your API endpoint
        questions = await response.json();
    } catch (error) {
        console.error('Error fetching questions:', error);
    }
}

function saveSelectedQuestions() {
    const selectedQuestionsContainer = document.getElementById('selected-questions');
    selectedQuestionsContainer.innerHTML = ''; // Clear previous content

    selectedQuestions.forEach(questionId => {
        // Find the question in the global questions array
        const question = questions.find(q => q.questionID === questionId);

        if (question) {
            // Convert the comma-separated choices string into an array
            const choices = question.choices ? question.choices.split(',') : [];

            // Generate HTML for each question and its choices
            const questionHtml = `
                <div class="question-table-container">
                    <table>
                        <thead>
                            <tr>
                                <th colspan="2">${question.questionText}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${choices.length > 0
                                ? choices.map(choice => `<tr><td>${choice}</td></tr>`).join('')
                                : '<tr><td colspan="2" class="no-choices">No choices available</td></tr>'
                            }
                        </tbody>
                    </table>
                </div>
            `;
            selectedQuestionsContainer.innerHTML += questionHtml;
        } else {
            console.error(`Question with ID ${questionId} not found.`);
        }
    });

    closeModal();
}
fetchQuestions();
// Function to open the confirmation modal for Publish action

function confirmPublish() {
    const title = document.querySelector('input[type="text"]').value;
    const program = document.getElementById('program').value;
    const semester = document.querySelector('select').value;
    
    if (!title || selectedQuestions.size === 0) {
        alert("Please enter a title and select at least one question.");
        return;
    }

    // Set the status to "Published" and confirm with user
    document.querySelector('#confirmation-modal').setAttribute('data-action', 'publish');
    openConfirmationModal();
}

// Function to open the confirmation modal for Drafts action
function confirmDrafts() {
    const title = document.querySelector('input[type="text"]').value;
    const program = document.getElementById('program').value;
    const semester = document.querySelector('select').value;

    if (!title || selectedQuestions.size === 0) {
        alert("Please enter a title and select at least one question.");
        return;
    }

    // Set the status to "Not Published" and confirm with user
    document.querySelector('#confirmation-modal').setAttribute('data-action', 'draft');
    openConfirmationModal();
}

// Open the confirmation modal
function openConfirmationModal() {
    document.getElementById('confirmation-modal').style.display = 'block';
}

// Close the confirmation modal
function closeConfirmationModal() {
    document.getElementById('confirmation-modal').style.display = 'none';
}

// Save the questionnaire after confirmation
function saveQuestionnaire(isPublish) {
    const title = document.querySelector('input[type="text"]').value;
    const program = document.getElementById('program').value;
    const semester = document.querySelector('select').value;
    const evaluationPeriod = document.getElementById('school-year').value;
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 6); // Set expiry date to 6 months later

    const questionsList = Array.from(selectedQuestions);

    const publicationStatus = isPublish ? "Published" : "Not Published";

    // Send the data to the backend
    fetch('/save-questionnaire', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            title,
            program,
            semester,
            evaluationPeriod,
            expiryDate: expiryDate.toISOString().split('T')[0], // Format date as YYYY-MM-DD
            publicationStatus,
            questions: questionsList
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("Questionnaire saved successfully!");
            window.location.reload(); // Reload page to reflect the changes
        } else {
            alert("There was an error saving the questionnaire.");
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("There was an error saving the questionnaire.");
    });

    closeConfirmationModal();
}



