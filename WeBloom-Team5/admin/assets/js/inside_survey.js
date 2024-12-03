document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('.footer .button');
    const questionsContainer = document.getElementById('questions-container');
    const statisticsContainer = document.getElementById('statistics-container');
    const respondentsContainer = document.getElementById('respondents-container');

    // Set the default visibility of sections
    const showQuestions = () => {
        questionsContainer.style.display = 'block';
        statisticsContainer.style.display = 'none';
        respondentsContainer.style.display = 'none';
    };

    const showStatistics = () => {
        questionsContainer.style.display = 'none';
        statisticsContainer.style.display = 'block';
        respondentsContainer.style.display = 'none';
    };

    const showRespondents = () => {
        questionsContainer.style.display = 'none';
        statisticsContainer.style.display = 'none';
        respondentsContainer.style.display = 'block';
    };

    // Initially show the questions container
    showQuestions();

    // Set up button click events
    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            // Remove the selected class from all buttons
            buttons.forEach(b => b.classList.remove('selected'));

            // Add the selected class to the clicked button
            e.target.classList.add('selected');

            // Toggle sections based on which button was clicked
            if (e.target.id === 'btn-questionnaire') {
                showQuestions();
            } else if (e.target.id === 'btn-statistics') {
                showStatistics();
            } else if (e.target.id === 'btn-respondents') {
                showRespondents();
            }
        });
    });
});
