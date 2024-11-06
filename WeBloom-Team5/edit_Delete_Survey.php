<?php

$host = "localhost";
$username = "root";
$password = "";
$dbname = "webloom";

$conn = new mysqli($host, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "SELECT q.questionText AS question, 
               q.questionID AS question_id, 
               q.categoryID AS category_id, 
               q.questionType AS type, 
               c.choice 
        FROM questions q
        LEFT JOIN choices c ON q.questionID = c.questionID
        ORDER BY q.questionID";
$result = $conn->query($sql);

$questions = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $questions[$row['question_id']]['question'] = $row['question'];
        $questions[$row['question_id']]['category_id'] = $row['category_id'];
        $questions[$row['question_id']]['type'] = $row['type'];
        $questions[$row['question_id']]['choices'][] = $row['choice'];
    }
}

$conn->close();
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Edit / Delete</title>
    <link rel="stylesheet" type="text/css" href="css/edit_Delete_Survey.css">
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
        <div class="search-container">
            <div class="search-icon">
                <img src="assets/images/search-icon.png" alt="Search Icon">
            </div>    
            <input type="text" class="search-input" placeholder="Search...">
            <button class="filter-button">
                <img src="assets/images/filter-icon.png" alt="Filter Icon">
            </button>
        </div>

        <div class="add-question">
            <button class="add-new-question">
                + Add new Question
            </button>
        </div>

        <div class="question-container">
            <?php foreach ($questions as $question_id => $question_data): ?>
                <div class="button-container">
                    <button id="delete">delete</button>
                    <button id="edit">edit</button>
                </div>
                <table class="styled-table">
                    <tr class="header-row">
                        <td colspan="2" class="question-cell">Question</td>
                        <td>Question ID</td>
                        <td><?php echo $question_id; ?></td>
                        <td>Category</td>
                        <td><?php echo $question_data['category_id'];?></td>
                    </tr>
                    <tr>
                        <td colspan="2">
                            <?php echo $question_data['question']; ?>
                        </td>
                        <td colspan="4" class="type-cell">Type:<br><?php echo $question_data['type']; ?></td>
                    </tr>
                    <tr class="options-header">
                        <td colspan="6">Options</td>
                    </tr>
                    <?php foreach ($question_data['choices'] as $choice): ?>
                        <tr>
                            <td colspan="6"><?php echo $choice; ?></td>
                        </tr>
                    <?php endforeach; ?>
                </table>
            <?php endforeach; ?>
        </div>
    </main>
</body>

</html>