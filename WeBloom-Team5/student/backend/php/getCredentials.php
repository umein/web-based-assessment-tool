<?php
require_once '../../shared/dbcon.php'; 

try {
    
    if (!isset($_SESSION['userID'])) {
        header("Location: Login.php"); 
        exit();
    }

    $userID = $_SESSION['userID'];
    
    $query = "
        SELECT u.username, p.programName, q.evalautionPeriod
        FROM users u
        INNER JOIN students s ON u.userID = s.userID
        INNER JOIN programs p ON s.programID = p.programID
        INNER JOIN questionnaires q ON p.programID = q.programID
        WHERE u.userID = ?
        LIMIT 1;";
    $stmt = $pdo->prepare($query);
    $stmt->execute([$userID]);

    $result = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($result) {
        $username = htmlspecialchars($result['username']);
        $programName = htmlspecialchars($result['programName']);
        $evaluationPeriod = htmlspecialchars($result['evalautionPeriod']);

        echo "<h1>{$username}</h1>";
        echo "<h2>{$programName} | {$evaluationPeriod}</h2>";
        // echo " "
    } else {
        $username = "Unknown";
        $programName = "N/A";
        $evaluationPeriod = "N/A";
    }
} catch (PDOException $e) {
    die("Database error: " . $e->getMessage());
}
?>
