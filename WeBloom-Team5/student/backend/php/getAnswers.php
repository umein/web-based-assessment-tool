<?php
session_start();
include '../../../shared/dbcon.php';

if (isset($_GET['responseID']) && isset($_GET['questionnaireID'])) {
    $responseID = $_GET['responseID'];
    $questionnaireID = $_GET['questionnaireID'];

    try {
        $query = "
        SELECT q.questionText, ra.answer
        FROM questions q
        INNER JOIN questionnaires qs ON q.questionID = qs.questionID
        INNER JOIN responses r ON r.questionnaireID = qs.questionnaireID
        INNER JOIN responseAnswer ra ON ra.responseID = r.responseID
        WHERE r.responseID = ? AND qs.questionnaireID = ?
        ";

        $stmt = $pdo->prepare($query);
        $stmt->execute([$responseID, $questionnaireID]);

        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);

        if (!empty($results)) {
            echo json_encode(['status' => 'success', 'data' => $results]);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'No responses found']);
        }
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'No response ID or questionnaire ID provided']);
}
?>
