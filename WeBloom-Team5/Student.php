<?php
session_start();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>surveytes</title>
    <link rel="stylesheet" type="text/css" href="css/studstyles.css">
</head>
<body>
<header>
    <nav class="navbar">
        <div class="logo">
            <a href="#">surveytes</a>
        </div>
        <div class="account-btn">
            <a href="#" class="btn"></a>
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
            <h1>surveys</h1>
            <h2>Help us enhance your experience by sharing your feedback! Your insights are crucial for guiding our improvements and innovations.</h2>
        </div>
        <div class="search-bar-container">
            <form action="search.php" method="GET">
                <input type="text" name="search" id="searchInput" placeholder="Search surveys..." class="search-bar">
                <button type="submit" class="search-btn">Search</button>
            </form>
        </div>
        <div class="survey-card-container" id="surveyCardContainer">
        <?php
        require_once '../WeBloom-Team5/includes/dbcon.php';
        try {
            if (!isset($_SESSION['programID'])) {
                echo "<p>Please log in to view surveys.</p>";
                exit; 
            }

            $programID = $_SESSION['programID'];

            $countQuery = "SELECT COUNT(DISTINCT title) as total 
                FROM questionnaires 
                WHERE (programID = :programID OR programID = 001) 
                AND evalautionPeriod = 'AY 2022-2023 First Semester' 
                AND publicationStatus = 'Published'";
            $countStmt = $pdo->prepare($countQuery);
            $countStmt->execute(['programID' => $programID]);
            $totalQuestionnaires = $countStmt->fetch(PDO::FETCH_ASSOC)['total'];

            $cardsPerPage = 6; 
            $totalPages = ceil($totalQuestionnaires / $cardsPerPage); 

            $query = "SELECT questionnaireID, title, MAX(datePublished) as datePublished 
                FROM questionnaires 
                WHERE (programID = :programID OR programID = 001) 
                AND evalautionPeriod = 'AY 2022-2023 First Semester' 
                AND publicationStatus = 'Published' 
                GROUP BY title";
                
            $stmt = $pdo->prepare($query);
            $stmt->execute(['programID' => $programID]);
            $cardIndex = 0;

            if ($stmt->rowCount() > 0) {
                while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                    $questionnaireId = isset($row['questionnaireID']) ? htmlspecialchars($row['questionnaireID']) : ''; 
                    $title = isset($row['title']) ? htmlspecialchars($row['title']) : ''; 
                    $datePublished = isset($row['datePublished']) ? htmlspecialchars($row['datePublished']) : ''; 
                    
                    $pageNumber = floor($cardIndex / $cardsPerPage) + 1;
                    echo "<div class='survey-card' data-title='{$title}' data-date='{$datePublished}' data-page='{$pageNumber}'>";
                    echo "<a href='survey.php?id={$questionnaireId}'>"; 
                    echo "<h3>{$title}</h3>";
                    echo "<p style='color: gray; position: absolute; bottom: 20px; left: 20px;'><small>Published on: {$datePublished}</small></p>";
                    echo "<img src='res/imgs/arrow.png' alt='Arrow' class='card-arrow'>";
                    echo "</a></div>";
                    $cardIndex++;
                }
            } else {
                echo "<p>No surveys available.</p>";
            }            

            echo "<script>var totalPages = {$totalPages};</script>"; 

        } catch (PDOException $e) {
            die("Query failed: " . $e->getMessage());
        }
        ?>
        </div>
        <div class="orb-container" id="orbContainer"></div>
        <span class="page-counter">1 / <?php echo $totalPages; ?></span>
        <div class="cardnav-buttons">
            <button class="arrow left-arrow">Prev</button>
            <button class="arrow right-arrow">Next</button>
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
        <div style="display: flex; justify-content: space-between; width: 100%; position: absolute;">
            <p style="margin-left: 16%; position: absolute; transform: translateY(60px);">Powered by WeBloom</p>
            <p style="margin-left: 76%; position: absolute; transform: translateY(60px);">© 2024 WeBloom / 9373</p>
        </div>
        <h1>SURVEYTES</h1>
    </div>
</footer>

<script src="script/script.js"></script>
</body>
</html>
