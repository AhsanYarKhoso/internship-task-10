<?php
require_once 'db_connection.php';

header('Content-Type: application/json');

try {
    $status = $_GET['status'] ?? 'all';
    
    if ($status === 'all') {
        $stmt = $pdo->query("SELECT * FROM tasks ORDER BY created_at DESC");
    } else {
        $stmt = $pdo->prepare("SELECT * FROM tasks WHERE status = ? ORDER BY created_at DESC");
        $stmt->execute([$status]);
    }
    
    $tasks = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode($tasks);
} catch (PDOException $e) {
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>