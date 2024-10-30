<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Add Questions</title>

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

        #footer-title-violet {
            color: white;
            font-size: 23.6px;
            font-family: Gulf;
            color: #d6b4fc;
        }

        .footer-line {
            height: 1px;
            background-color: black;
        }

        footer p {
            color: black;
            font-size: 23.6px;
            font-family: Gulf;
        }

        #footer-div {
            text-align: center;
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
    <main></main>
    <footer>

        <div id="footer-div">
            <hr class="footer-line">
            <p>
                <span id="footer-title-violet">sur</span>v<span id="footer-title-violet">e</span>ytes
            </p>
        </div>
    </footer>
</body>

</html>