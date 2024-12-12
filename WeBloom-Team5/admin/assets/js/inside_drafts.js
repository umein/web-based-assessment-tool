document.addEventListener('DOMContentLoaded', () => {
    const questionnaireID = parseInt(document.querySelector('script').dataset.questionnaireid, 10);

    // Open the modal and fetch available questions
    document.getElementById('add-question').addEventListener('click', async () => {
        const response = await fetch(`/api/available-questions/${questionnaireID}`);
        const availableQuestions = await response.json();

        const questionList = document.getElementById('question-list');
        questionList.innerHTML = ''; // Clear existing content

        if (availableQuestions.length === 0) {
            const li = document.createElement('li');
            li.textContent = 'No questions available to add.';
            questionList.appendChild(li);
        } else {
            availableQuestions.forEach((question) => {
                const li = document.createElement('li');
                li.textContent = question.questionText;
                li.dataset.questionID = question.questionID;

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.value = question.questionID;

                li.prepend(checkbox);
                questionList.appendChild(li);
            });
        }

        // Open the modal (using Bootstrap modal or similar library)
        const modal = new bootstrap.Modal(document.getElementById('questionModal'));
        modal.show();
    });

    // Save selected questions
    document.getElementById('save-questions').addEventListener('click', async () => {
        const selectedQuestions = Array.from(document.querySelectorAll('#question-list input:checked'))
            .map(input => parseInt(input.value, 10));

        if (selectedQuestions.length === 0) {
            alert('No questions selected.');
            return;
        }

        const response = await fetch('/api/add-questions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ questionnaireID, selectedQuestions })
        });

        if (response.ok) {
            alert('Questions added successfully.');
            location.reload(); // Reload the page to reflect changes
        } else {
            alert('Failed to save questions.');
        }
    });
});
