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

<header id="stud-accounts">
    <nav class="navbar" >
        <div class="logo">
            <a href="studHome.php">surveytes</a>
        </div>
        <div class="navbar-buttons">
            <a class="nav-btn" href="studHome.php">home</a>
            <a class="nav-btn" href="studAccounts.php">profile</a>
            <a class="logout-btn" href="logout.php">logout</a>
        </div>
    </nav>
</header>

<main>
    <div class="account-cntr" id="accountContainer">
        <div class="surveyh-container" style="margin-top: 15vh; display: block;">
            <h1>User Username</h1>
            <h3>BSCS   |   A.Y. 2024-2025 First Semester</h3>
        </div>
        <div class="orb-container" id="orbContainer" style="height: 90vh; margin-top: -15%"></div>
    </div>

    <div class="moreinfo-cntr">
        <div class="account-menu">
            <button class="about-btn active">ABOUT</button>
            <button class="acts-btn">ACTIVITIES</button>
        </div>

        <div class="about-cntr" id="aboutContainer">
            <h2>About</h2>
            <p>Sample sample sample sample sample.</p>
        </div>
       
    </div>

    <button class="top-btn" id="topBtn">↑</button>
</main>

<footer>
    <?php include('footer.php'); ?>
</footer>

<script src="../../student/assets/js/script.js"></script>
</body>
</html>
