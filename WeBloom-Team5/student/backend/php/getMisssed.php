<?php
include '../../../shared/dbcon.php';
session_start();

if (isset($_SESSION['userID'])) {
    $userID = $_SESSION['userID'];

    try {
        $query = "
            SELECT DISTINCT q.questionnaireID, q.title
            FROM questionnaires q
            LEFT JOIN responses r ON q.questionnaireID = r.questionnaireID 
            AND r.studentID = (SELECT studentID FROM students WHERE userID = ?)
            WHERE q.publicationStatus = 'expired' 
            AND r.responseID IS NULL
            AND (q.programID = (SELECT programID FROM students WHERE userID = ?) OR q.programID = 100);";

        $stmt = $pdo->prepare($query);
        $stmt->execute([$userID]);

        $missed_results = $stmt->fetchAll(PDO::FETCH_ASSOC);

        if (!empty($missed_results)) {
            foreach ($missed_results as $row) {
                echo "<div class='response-item'>";
                echo "<div class='response-title'>";
                echo "<label><strong>Title:</strong></label><br>"; 
                echo "<span>" . htmlspecialchars($row['title']) . "</span>"; 
                echo "</div>";
                echo "<div class='response-period'>";
                echo "<div class='icon-container'>";
                echo "<img class='view-icon' src='../../student/assets/imgs/eye-icon.png' alt='View Icon'>";
                echo "</div>";
                echo "</div>";
                echo "<div class='response-published-date'>";
                echo "<div class='icon-container'>";
                echo "<img class='download-icon' src='../../student/assets/imgs/dl-icon.png' alt='Download Icon'>";
                echo "</div>";
                echo "</div>";
                echo "</div>"; 
            }
        } else {
            echo "<p>No missed questionnaires.</p>";
        }
    } catch (PDOException $e) {
        echo "<p>Error retrieving missed data: " . htmlspecialchars($e->getMessage()) . "</p>";
    }
} else {
    echo "<p>No user is logged in.</p>";
}
?>