<?php
session_start();
require_once '../../../shared/dbcon.php';

if (!isset($_SESSION['programID'])) {
    echo "<p>Please log in to view surveys.</p>";
    exit;
}

$programID = $_SESSION['programID'];
$evaluationPeriod = 'AY 2022-2023 First Semester';
$publicationStatus = 'Published';

try {
    // Count total surveys for pagination
    $countQuery = "
        SELECT COUNT(DISTINCT title) as total 
        FROM questionnaires 
        WHERE (programID = :programID OR programID = 001) 
        AND evalautionPeriod = :evaluationPeriod 
        AND publicationStatus = :publicationStatus";
    $countStmt = $pdo->prepare($countQuery);
    $countStmt->execute([
        'programID' => $programID,
        'evaluationPeriod' => $evaluationPeriod,
        'publicationStatus' => $publicationStatus
    ]);
    $totalQuestionnaires = $countStmt->fetch(PDO::FETCH_ASSOC)['total'];

    $cardsPerPage = 6; 
    $totalPages = ceil($totalQuestionnaires / $cardsPerPage);

    // Fetch surveys grouped by title
    $query = "
        SELECT questionnaireID, title, MAX(datePublished) as datePublished 
        FROM questionnaires 
        WHERE (programID = :programID OR programID = 001) 
        AND evalautionPeriod = :evaluationPeriod 
        AND publicationStatus = :publicationStatus 
        GROUP BY title
        ORDER BY MAX(datePublished) DESC";
    $stmt = $pdo->prepare($query);
    $stmt->execute([
        'programID' => $programID,
        'evaluationPeriod' => $evaluationPeriod,
        'publicationStatus' => $publicationStatus
    ]);

    $cardIndex = 0;

    if ($stmt->rowCount() > 0) {
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $questionnaireId = htmlspecialchars($row['questionnaireID']);
            $title = htmlspecialchars($row['title']);
            $datePublished = htmlspecialchars($row['datePublished']);

            $pageNumber = floor($cardIndex / $cardsPerPage) + 1;
            echo "<div class='survey-card' data-title='{$title}' data-date='{$datePublished}' data-page='{$pageNumber}'>";
            echo "<a href='../../view/survey.php?id={$questionnaireId}'>"; 
            echo "<h3>{$title}</h3>";
            echo "<p style='color: gray; position: absolute; bottom: 20px; left: 20px;'><small>Published on: {$datePublished}</small></p>";
            echo "<img src='../../student/assets/imgs/arrow.png' alt='Arrow' class='card-arrow'>";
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
