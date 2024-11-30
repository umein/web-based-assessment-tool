<?php
session_start();
if (!isset($_SESSION['username']) || !isset($_SESSION['programID'])) {
    header("Location: ../../shared/view/login.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Surveytes</title>
    <link rel="stylesheet" type="text/css" href="../../student/assets/css/studstyles.css">
</head>
<body>
<header>
    <nav class="navbar">
        <div class="logo">
            <a href="#">Surveytes</a>
        </div>
        <div class="account-btn">
            <a href="../../shared/logout.php" class="btn">Logout</a>
        </div>
    </nav>
</header>

<main>
    <div class="welcome-container">
        <h1>Hi, <?php echo htmlspecialchars(ucfirst($_SESSION['username'])); ?>!</h1>
        <p>Welcome back! Your <span class="highlight-bg">insights</span> are <span class="highlight">INVALUABLE</span> to us—share your thoughts and help shape a <span class="highlight"><i>better experience.</i></span></p>
    </div>
    
    <div class="survey-container">
        <div class="surveyh-container">
            <h1>Surveys</h1>
            <h2>Help us enhance your experience by sharing your feedback! Your insights are crucial for guiding our improvements and innovations.</h2>
        </div>
        <div class="search-bar-container">
            <input type="text" id="searchInput" placeholder="Search surveys..." class="search-bar">
            <button type="button" id="searchButton" class="search-btn">Search</button>
        </div>
        <div class="survey-card-container" id="surveyCardContainer">
            <!-- Survey cards will be dynamically loaded here -->
        </div>
        <div class="orb-container" id="orbContainer"></div>
        <span class="page-counter" id="pageCounter">1 / 1</span>
        <div class="cardnav-buttons">
            <button class="arrow left-arrow" id="prevButton" disabled>Prev</button>
            <button class="arrow right-arrow" id="nextButton" disabled>Next</button>
        </div>
    </div>

    <div class="feedback-cntr">
        <h1>Take a <span class="highlight"><i>moment to share</i></span> your <span class="highlight-bg">feedback</span> about your experience on our website.</h1>
        <hr>
        <form action="#" method="post" class="feedback-form">
            <textarea id="feedback" name="feedback" rows="5" placeholder="Share your thoughts here..."></textarea>
            <button type="submit" class="submit-btn">Submit Feedback</button>
        </form>
    </div>
</main>

<footer>
    <div class="footer-cntr">
        <h2>Your Knowledge, Your Test,<br>Your Results.</h2><br>
        <table>
            <tr>
                <th>USEFUL</th>
                <th>LEGAL</th>
                <th>UPDATES</th>
            </tr>
            <tr>
                <td><button class="footer-btn">questionnaires</button></td>
                <td><button class="footer-btn">privacy policy</button></td>
                <td><button class="footer-btn">facebook</button></td>
            </tr>
            <tr>
                <td><button class="footer-btn">history</button></td>
                <td><button class="footer-btn">terms & conditions</button></td>
                <td><button class="footer-btn">g-mail</button></td>
            </tr>
        </table>
        <p style="margin: 20px 0;">Powered by WeBloom | © 2024 WeBloom / 9373</p>
        <h1>Surveytes</h1>
    </div>
</footer>

<script src="../../student/assets/js/script.js"></script>
</body>
</html>
