<?php
session_start();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Form</title>
    <link rel="stylesheet" type="text/css" href="shared/assets/css/login-style.css">
</head>
<body>
<header></header>
<main>
    <div class="login-container">
        <img src="student/assets/imgs/login_logo.png" alt="Login logo" class="login-logo">
        <form action="shared/loginQuery.php" method="post">
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <input type="submit" value="Sign In">
        </form>
        <div class="message">
            <?php
                if (isset($_GET['error'])) {
                    if ($_GET['error'] == 'invalidcredentials') {
                        echo '<p style="color:red;">Invalid username or password. Please try again.</p>';
                    }
                }
            ?>
        </div>
    </div>
    <div class="login-image">
        <img src="student/assets/imgs/login_image.png" alt="Login Image">
    </div>
</main>  
<footer></footer>  
</body>
</html>