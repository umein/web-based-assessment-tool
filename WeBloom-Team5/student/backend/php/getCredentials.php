<?php
require_once '../../shared/dbcon.php';

if (isset($_SESSION['userID'])) {
    $userID = $_SESSION['userID'];

    try {
        $query = "
        SELECT u.firstname, u.lastname, u.gender, u.email, u.pass, 
               u.userID, s.studentID, p.programName, q.evalautionPeriod
        FROM users u
        LEFT JOIN students s ON u.userID = s.userID
        LEFT JOIN programs p ON s.programID = p.programID
        LEFT JOIN questionnaires q ON p.programID = q.programID
        WHERE u.userID = ?
        LIMIT 1";

        $stmt = $pdo->prepare($query);
        $stmt->execute([$userID]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($result) {
            echo "<h3>First Name: " . htmlspecialchars($result['firstname']) . "</h3>";
            echo "<h3>Last Name: " . htmlspecialchars($result['lastname']) . "</h3>";
            echo "<h3>Course: " . htmlspecialchars($result['programName']) . "</h3>";
            echo "<h3>Gender: " . htmlspecialchars($result['gender']) . "</h3>";
            echo "<h3>Email: " . htmlspecialchars($result['email']) . "</h3>";
            echo "<h3>User ID: " . htmlspecialchars($result['userID']) . "</h3>";
            echo "<h3>Student ID: " . htmlspecialchars($result['studentID']) . "</h3>";
            echo "<h3>Evaluation Period: " . htmlspecialchars($result['evalautionPeriod']) . "</h3>";
            echo "<h3>Password: " . htmlspecialchars($result['pass']) . "</h3>";
        } else {
            echo "<p>No user information found.</p>";
        }
    } catch (PDOException $e) {
        echo "<p>Error retrieving data: " . $e->getMessage() . "</p>";
    }
} else {
    echo "<p>No user is logged in.</p>";
}
?>
