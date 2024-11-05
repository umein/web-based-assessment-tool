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
        <div class="welcoming-msg">
            <div class="welcoming-text">welcome to</div><br>
            <div class="highlight"><i>surveytes!</i></div>
        </div>
    </div>
    
    <div class="survey-container">
        <h1>surveys</h1>
        <h2>Help us enhance your experience by sharing your feedback! Your insights are crucial for guiding our improvements and innovations.</h2>
        <div class="survey-card-container">
        <?php
        require_once 'C:/wamp64/www/webloom-1/WeBloom-Team5/includes/dbcon.php';
        try {
            $query = "SELECT questionnaireid, title, MAX(datePublished) as datePublished FROM questionnaires GROUP BY title LIMIT 8";
            $stmt = $pdo->prepare($query);
            $stmt->execute();

            if ($stmt->rowCount() > 0) {
                while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                    $questionnaireId = htmlspecialchars($row['questionnaireid']); 
                    $title = htmlspecialchars($row['title']);
                    $datePublished = htmlspecialchars($row['datePublished']);
                
                    echo "<div class='survey-card'>";
                    echo "<a href='survey.php?id={$questionnaireId}'>"; 
                    echo "<h3>{$title}</h3>";
                    echo "<p><small>Published on: {$datePublished}</small></p>";
                    echo "</a></div>";
                }
            } else {
                echo "<p>No surveys available.</p>";
            }

        } catch (PDOException $e) {
            die("Query failed: " . $e->getMessage());
        }
        ?>
        </div>
        <div class="orb-container" id="orbContainer"></div>
        <div class="cardnav-buttons">
            <button class="arrow left-arrow">&#10094;</button> 
            <button class="arrow right-arrow">&#10095;</button> 
        </div>
    </div>


    <div class="feedback-cntr">
        <div class="welcoming-msg">
            <div class="welcoming-text">welcome to</div><br>
            <div class="highlight"><i>surveytes!</i></div>
        </div>
        <div class="orb-container" id="orbContainer"></div>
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
                <td>questionnaires</td>
                <td>privacy policy</td>
                <td>facebook</td>
            </tr>
            <tr>
                <td>history</td>
                <td>terms & conditions</td>
                <td>g-mail</td>
            </tr>
        </table>
        <h1>SURVEYTES</h1>
    </div>
</footer>

<script src="script/script.js"></script>
</body>
</html>
