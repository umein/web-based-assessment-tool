<?php
session_start();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>surveytes</title>
    <link rel="stylesheet" type="text/css" href="../../student/assets/css/studstyles.css">
</head>
<body>

    <header>
        <nav class="navbar" style="background-color: transparent; border-bottom: 1px solid black; font-style: normal; position: sticky;">
            <div class="logo" style="margin-left: 10%;">
                <a href="studAccounts.php" style="color: black; background-color: transparent;">&lt;</a>
                <a href="responses.php" style="color: black; background-color: transparent;">surveytes</a>
            </div>
            <div class="nav-text">
            <h2>Questionnaire ID: <?php echo isset($_GET['questionnaireID']) ? htmlspecialchars($_GET['questionnaireID']) : 'N/A'; ?></h2>
            </div>
        </nav>
    </header>

    <main>
        <div class="answer-container" id="answerContainer">
            <div class="question-container" id="questionContainer">
                <div class="question-row">
                </div>
                <div class="answer-row">
                </div>
            </div>
        </div>
    </main>

    <script src="../../student/assets/js/script.js"></script>

</body>
</html>
