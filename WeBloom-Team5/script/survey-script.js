
const questionsPerPage = 3;
let currentPage = 1;
const selectedChoices = new Array(questions.length).fill(null);

function displayQuestions(page) {
    const start = (page - 1) * questionsPerPage;
    const end = start + questionsPerPage;
    const questionContainer = document.getElementById('question-container');
    questionContainer.innerHTML = '';

    questions.slice(start, end).forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.classList.add('question');
        
        const questionText = document.createElement('p');
        questionText.classList.add('question-text');
        questionText.innerText = q.questionText;
        questionDiv.appendChild(questionText);

        q.choices.forEach(choice => {
            const choiceLabel = document.createElement('label');
            choiceLabel.classList.add('choice');

            const choiceInput = document.createElement('input');
            choiceInput.type = 'radio';
            choiceInput.name = `question_${start + index + 1}`;
            choiceInput.value = choice;
            choiceInput.classList.add('choice-input');

            if (selectedChoices[start + index] === choice) {
                choiceInput.checked = true;
            }

            choiceInput.addEventListener('change', () => {
                selectedChoices[start + index] = choice;
                updateProgressBar();
            });

            choiceLabel.appendChild(choiceInput);
            const choiceText = document.createTextNode(choice);
            choiceLabel.appendChild(choiceText);

            questionDiv.appendChild(choiceLabel);
        });

        questionContainer.appendChild(questionDiv);
    });

    document.getElementById('prev-btn').disabled = page === 1;
    document.getElementById('next-btn').disabled = end >= questions.length;

    updateProgressBar();
}

function updateProgressBar() {
    const answeredCount = selectedChoices.filter(choice => choice !== null).length;
    const totalQuestions = questions.length;
    const progressPercentage = (answeredCount / totalQuestions) * 100;

    document.getElementById('progress-bar').style.width = progressPercentage + '%';
    document.getElementById('progress-percentage').innerText = Math.round(progressPercentage) + '%';

    const nextButton = document.getElementById('next-btn');

    if (currentPage * questionsPerPage >= totalQuestions) {
        nextButton.innerText = 'Submit';
        nextButton.onclick = submitSurvey;
        if(progressPercentage === 100){
            nextButton.disabled = false;
        }else{
            nextButton.disabled = true;
        }
    } else {
        nextButton.innerText = 'Next';
        nextButton.onclick = nextPage;
        nextButton.disabled = false;
    }
}

function nextPage() {
    if (currentPage * questionsPerPage < questions.length) {
        currentPage++;
        displayQuestions(currentPage);
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        displayQuestions(currentPage);
    }
}

function submitSurvey() {
    const answers = selectedChoices.map((choice, index) => {
        return { questionID: questions[index].questionID, answer: choice };
    });
    console.log(JSON.stringify({
        questionnaireID: questionnaireID,
        studentID: studentID,
        answers: selectedChoices.map((choice, index) => {
            return { questionID: questions[index].questionID, answer: choice };
        })
    }));
    fetch('submitSurvey.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            questionnaireID: questionnaireID,
            studentID: studentID,
            answers: answers
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("Survey submitted successfully!");
            window.location.href = "Student.php";
        } else {
            alert("Error submitting survey: " + data.message);
        }
    })
    .catch(error => console.error('Error:', error));
}

displayQuestions(currentPage);
