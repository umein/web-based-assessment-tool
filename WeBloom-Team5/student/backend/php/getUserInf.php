<?php
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

include '../../shared/dbcon.php';

if (isset($_SESSION['username'])) {
    $username = $_SESSION['username'];

    $query = "SELECT firstname, lastname FROM users WHERE username = ?";
    $stmt = $pdo->prepare($query);
    $stmt->execute([$username]);

    if ($stmt->rowCount() > 0) {
        $user = $stmt->fetch(PDO::FETCH_ASSOC); 
        echo json_encode($user); 
    } else {
        echo json_encode(['error' => 'User not found']);
    }
} else {
    echo json_encode(['error' => 'Not logged in']);
}
?>
