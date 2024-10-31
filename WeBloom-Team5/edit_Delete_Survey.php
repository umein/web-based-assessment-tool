<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Edit / Delete</title>

    <style>
        @font-face {
            font-family: 'Gulf';
            src: url('/WeBloom-Team5/assets/GulfsDisplay-NormalItalic.ttf') format('truetype');
        }

        @font-face {
            font-family: 'Agrandir';
            src: url('/WeBloom-Team5/assets/Agrandir-Regular.otf') format('truetype');
        }


        header {
            position: fixed;
            width: 100%;
            top: 0;
            left: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 5px;
            background-color: black;
            z-index: 1000;
            min-height: 60px;
        }

        body {
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
        }

        main {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding-top: 30px;
        }

        .left-section p {
            color: white;
            font-size: 23.6px;
            font-family: Gulf;
        }

        #title {
            color: #d6b4fc;
        }

        .nav {
            list-style-type: none;
            padding: 0;
            margin: 0;
            display: flex;
        }

        .nav li {
            margin-left: 20px;
        }

        .nav a {
            text-decoration: none;
            color: white;
            font-family: Agrandir;
            font-size: 15px;
            padding: 5px 15px;
            transition: background-color 0.3s, border-radius 0.3s;
        }

        .nav a:hover {
            background-color: #d6b4fc;
            color: black;
            border-radius: 50px;
            padding: 5px 15px;
        }

        .search-and-button-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            margin-top: 60px;
            position: relative;
        }

        #input-wrapper,
        #button-wrapper {
            width: 650px;
        }

        .search-input {
            padding: 6px;
            font-size: 16px;
            border: 2px solid black;
            width: 97.5%;
            margin-bottom: 8px;
        }

        #addQuestionButton {
            padding: 6px;
            font-size: 16px;
            background-color: black;
            color: white;
            font-family: Agrandir;
            border: none;
            cursor: pointer;
            width: 100%;
            margin-bottom: 20px;
        }

        .edit-or-delete-container {
            width: 75%;
            margin-top: 10px;
            display: flex;
            justify-content: flex-end;
        }

        .edit-or-delete-container button {
            padding: 10px 30px;
            font-size: 16px;
            background-color: black;
            color: white;
            font-family: Agrandir;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            margin-left: 10px;
        }

        .pages-container {
            margin-top: 15px;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 10%;
        }

        .button {
            font-family: Agrandir;
            padding: 10px 20px;
            background-color: black;
            color: white;
            border: none;
            cursor: pointer;
        }

        .button:hover {
            background-color: #d6b4fc;
        }

        .numbers {
            display: flex;
            gap: 10px;
        }

        .number {
            cursor: pointer;
            color: black;
            font-family: Agrandir;
        }

        .number:hover {
            text-decoration: none;
            color: #d6b4fc;
        }

        
        .container {
            display: flex;
            flex-wrap: nowrap;
            flex-direction: column;
            width: 65%;
            margin: auto;
            margin-bottom: 70px;
            margin-top: 50px;
        }

        .top-row,
        .middle-row,
        .bottom-row {
            display: flex;
            justify-content: space-between;
        }


        .delete-container,
        .edit-container {
            flex: 0.80;
            text-align: left;
            padding-left: 5px;
            border: 1px solid black;
            height: 35px;
        }

        .question-container {
            flex: 5;
            text-align: center;
            background-color: pink;
        }


        .question-ID-container,
        .category-container {

            padding: 2px;
            width: 90px;
            text-align: center;
            border: 1px solid black;
        }

        .bottom-row {
            flex: 1;
            height: 90px;
            border: 1px solid black;
            border-top: none;
            flex-direction: column;
        }

        .vertical-container {
            display: flex;
            flex-direction: column;
            border-right: 1px solid black;
            border-top: none;

        }

        .type {
            padding: 20px;
            text-align: center;
            border: 1px solid black;
            border-top: none;
            border-left: none;
        }

        .question-type,
        .question-ID-container,
        .category-container,
        .options-container {
            background-color: pink;
            border: 1px solid black;
            border-top: none;
        }

        .top-row {
            border: 1px solid black;
        }

        .question-ID,
        .category-ID {
            width: 20px;
            text-align: center;
            padding-top: 3px;
            border-right: 1px solid black;

        }

        .question-text {
            border: 2px solid black;
            flex: 1;
        }

        .options,
        .options-container {
            flex: 1;
            max-width: 100%;
            border: 1px solid black;
            padding: 5px;
        }

        .edit-or-delete-container {
            width: 75%;
            margin-top: 10px;
            display: flex;
            justify-content: flex-end;
        }

        .edit-or-delete-container button {
            padding: 10px 30px;
            font-size: 16px;
            background-color: black;
            color: white;
            font-family: Agrandir;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            margin-left: 10px;
            margin-bottom: 5px;
        }
    </style>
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
        <div class="search-and-button-container">
            <div id="input-wrapper">
                <input type="text" class="search-input" placeholder="Search...">
            </div>
            <div id="button-wrapper">
                <button id="addQuestionButton">+ Add New Question</button>
            </div>
        </div>

        
        <div class="container">
            <div class="edit-or-delete-container">
                <button id="delete-button">delete</button>
                <button id="edit-button">edit</button>
            </div>

            <div class="top-row">
                <div class="question-container">Question</div>
                <div class="question-ID-container">Question ID</div>
                <div class="question-ID">1</div>
                <div class="category-container">Category</div>
                <div class="category-ID">4</div>
            </div>

            <div class="middle-row">
                <div class="question-text">LOREM QUISTION TEXT</div>
                <div class="vertical-container">
                    <div class="question-type">Type:</div>
                    <div class="type">Multiple Choice</div>
                </div>
            </div>

            <div class="bottom-row">
                <div class="options-container">Options</div>
                <div class="options">Option 1</div>
                <div class="options">Option 2</div>
                <div class="options">Option 3</div>
            </div>
        </div>

        <div class="pages-container">
            <button class="button">Button 1</button>
            <div class="numbers">
                <span class="number">1</span>
                <span class="number">2</span>
                <span class="number">3</span>
                <span class="number">4</span>
                <span class="number">5</span>
            </div>
            <button class="button">Button 2</button>
        </div>
    </main>

    <footer>

    </footer>

</body>

</html>