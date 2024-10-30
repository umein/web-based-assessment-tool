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

        body {
            margin: 0;
        }

        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 20px;
            background-color: black;
            border-bottom: 1px solid #ccc;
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
            font-size: 13px;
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
            margin-top: 50px;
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

        <div class="edit-or-delete-container">


            <button id="delete-button">delete</button>
            <button id="edit-button">edit</button>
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