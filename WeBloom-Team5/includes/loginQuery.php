<?php
if ($_SERVER["REQUEST_METHOD"] == "GET") {

    $username = $_GET["username"];
    $pwd = $_GET["password"];

    try {
        require_once "dbhcon.php"; 

        $query = "SELECT * FROM users WHERE username = ? AND pass = ?";
        $stmt = $pdo->prepare($query);
        $stmt->execute([$username, $pwd]);

        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            header("Location: ../User.php");
            die(); 
        } else {
            header("Location: ../Login.php?error=invalidcredentials");
            die();
        }

        $pdo = null;
        $stmt = null;

    } catch (PDOException $e) {
        die("Query failed: " . $e->getMessage());
    }
} else {

    header("Location: ../Login.php");
    die();
}
?>
