<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Edit / Delete</title>
    <link rel="stylesheet" href="css/edit_Delete_Survey.css">
    <script src="script/edit_Delete_Survey.js" defer></script>
</head>

<body>
    <header>
        <div class="left-section">
            <p><span id="title">sur</span>v<span id="title">e</span>ytes</p>
        </div>
        <div class="right-section">
            <ul class="nav">
                <li><a href="#">home</a></li>
                <li><a href="#">surveys</a></li>
                <li><a href="#">drafts</a></li>
                <li><a href="#">questions</a></li>
                <li><a href="#">logout</a></li>
            </ul>
        </div>
    </header>

    <main>
        <div class="input-container">
            <div id="text-container">
                <img id="search" src="assets/images/search-icon.png" alt="search">
                <input type="text" class="search-input" placeholder="Search...">
            </div>
            <div>
                <img id="filter" src="assets/images/filter-icon.png" alt="filter">
                <img id="cancel" src="assets/images/cancel-icon.png" alt="cancel button">
            </div>
        </div>

        <div id="button-wrapper">
            <button id="addQuestionButton">+ Add New Question</button>
        </div>

        <div>
            <div class="popup-category-questionType">
                <p>Category</p>
                <hr>
                <ul id="categories">
                    <li>Academic Experience</li>
                    <li>Campus Facilities'</li>
                    <li>Extracurricular Activities</li>
                    <li>Mental Health and Wellbeing</li>
                    <li>Career Services</li>
                    <li>Diversity and Inclusion</li>
                    <li>Online Learning Experiences</li>
                    <li>Community and Social Life</li>
                    <li>Feedback Communication</li>
                    <li>Future Aspirations</li>
                </ul>
                <p>Question Type</p>
                <hr>
                <ul id="types">
                    <li>Likert Scale</li>
                    <li>Multiple Choice</li>
                </ul>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">1</p>
                </div>
                <div class="category-container">
                    <p id="container-title">Category</p>
                </div>
                <div class="category-ID">
                    <p id="container-title">4</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Multiple Choice</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">a. Lorem </p>
                </div>
                <div class="options">
                    <p id="option-text">b. Lorem </p>
                </div>
                <div class="options">
                    <p id="option-text">c. Lorem </p>
                </div>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">2</p>
                </div>
                <div class="category-container">Category</div>
                <div class="category-ID">
                    <p id="container-title">6</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et<br> elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Likert</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">amazing </p>
                </div>
                <div class="options">
                    <p id="option-text">b. surprising </p>
                </div>
                <div class="options">
                    <p id="option-text">c. isnt it </p>
                </div>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">3</p>
                </div>
                <div class="category-container">Category</div>
                <div class="category-ID">
                    <p id="container-title">9</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et<br> elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Essay</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">c. isnt it </p>
                </div>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">3</p>
                </div>
                <div class="category-container">Category</div>
                <div class="category-ID">
                    <p id="container-title">9</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et<br> elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Essay</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">c. isnt it </p>
                </div>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">3</p>
                </div>
                <div class="category-container">Category</div>
                <div class="category-ID">
                    <p id="container-title">9</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et<br> elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Essay</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">c. isnt it </p>
                </div>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">3</p>
                </div>
                <div class="category-container">Category</div>
                <div class="category-ID">
                    <p id="container-title">9</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et<br> elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Essay</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">c. isnt it </p>
                </div>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">3</p>
                </div>
                <div class="category-container">Category</div>
                <div class="category-ID">
                    <p id="container-title">9</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et<br> elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Essay</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">c. isnt it </p>
                </div>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">3</p>
                </div>
                <div class="category-container">Category</div>
                <div class="category-ID">
                    <p id="container-title">9</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et<br> elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Essay</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">c. isnt it </p>
                </div>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">3</p>
                </div>
                <div class="category-container">Category</div>
                <div class="category-ID">
                    <p id="container-title">9</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et<br> elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Essay</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">c. isnt it </p>
                </div>
            </div>
        </div>

        <div class="container">

            <div class="edit-or-delete-container">
                <div id="button-container">
                    <button id="delete-button">delete</button>
                    <button id="edit-button">edit</button>
                </div>
            </div>

            <div class="top-row">
                <div class="question-container">
                    <p id="container-title">Question</p>
                </div>
                <div class="question-ID-container">
                    <p id="container-title">Question ID</p>
                </div>
                <div class="question-ID">
                    <p id="container-title">3</p>
                </div>
                <div class="category-container">Category</div>
                <div class="category-ID">
                    <p id="container-title">9</p>
                </div>
            </div>

            <div class="middle-row">
                <div class="question-text">Curabitur ut scelerisque enim. Proin viverra volutpat turpis vitae porta. <br>Integer convallis urna sed eros aliquam, et<br> elementum risus porta</div>
                <div class="vertical-container">
                    <div class="question-type">
                        <p id="container-title">Type:</p>
                    </div>
                    <div class="type">
                        <p id="type-text">Essay</p>
                    </div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">
                    <p id="container-title">Options</p>
                </div>
                <div class="options">
                    <p id="option-text">c. isnt it </p>
                </div>
            </div>
        </div>

        <div class="pages-container">
            <button class="button-prev">prev</button>
            <div class="numbers">
                <span class="number">1</span>
                <span class="number">2</span>
                <span class="number">3</span>
                <span class="number">4</span>
                <span class="number">5</span>
            </div>
            <button class="button-next">next</button>
        </div>
    </main>

    <footer>

    </footer>

</body>

</html>