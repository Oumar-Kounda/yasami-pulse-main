<?php
/**
 * Fonctions utilitaires - YASAMI PULSE
 */

/**
 * Génère un UUID v4
 */
function generateUUID() {
    $data = random_bytes(16);
    $data[6] = chr(ord($data[6]) & 0x0f | 0x40); // version 4
    $data[8] = chr(ord($data[8]) & 0x3f | 0x80); // variant
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
}

/**
 * Vérifie si l'utilisateur est authentifié
 */
function isAuthenticated() {
    return isset($_SESSION['user_id']);
}

/**
 * Récupère l'utilisateur connecté
 */
function getCurrentUser() {
    if (!isAuthenticated()) {
        return null;
    }
    global $pdo;
    $stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);
    return $stmt->fetch();
}

/**
 * Hash un mot de passe
 */
function hashPassword($password) {
    return password_hash($password, PASSWORD_BCRYPT);
}

/**
 * Vérifie un mot de passe
 */
function verifyPassword($password, $hash) {
    return password_verify($password, $hash);
}

/**
 * Connecte un utilisateur
 */
function loginUser($userId) {
    $_SESSION['user_id'] = $userId;
    $_SESSION['last_activity'] = time();
}

/**
 * Déconnecte un utilisateur
 */
function logoutUser() {
    session_destroy();
}

/**
 * Redirige vers une page
 */
function redirect($page) {
    header("Location: index.php?page=$page");
    exit;
}

/**
 * Retourne une réponse JSON
 */
function jsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

/**
 * Génère un token JWT simple
 */
function generateToken($userId) {
    $header = base64url_encode(json_encode(['typ' => 'JWT', 'alg' => 'HS256']));
    $payload = base64url_encode(json_encode(['user_id' => $userId, 'exp' => time() + 86400]));
    $signature = hash_hmac('sha256', "$header.$payload", JWT_SECRET, true);
    return "$header.$payload." . base64url_encode($signature);
}

/**
 * Encode en base64 URL-safe
 */
function base64url_encode($data) {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

/**
 * Décode un token JWT simple
 */
function verifyToken($token) {
    $parts = explode('.', $token);
    if (count($parts) !== 3) {
        return false;
    }
    $header = base64_decode($parts[0]);
    $payload = base64_decode($parts[1]);
    $signature = base64_decode($parts[2]);
    
    $expected = hash_hmac('sha256', "$parts[0].$parts[1]", JWT_SECRET, true);
    if ($signature !== $expected) {
        return false;
    }
    
    $data = json_decode($payload, true);
    if ($data['exp'] < time()) {
        return false;
    }
    
    return $data;
}

/**
 * Sanitize une entrée utilisateur
 */
function sanitize($input) {
    return htmlspecialchars(strip_tags(trim($input)));
}

/**
 * Valide un email
 */
function isValidEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

/**
 * Formate une date
 */
function formatDate($date, $format = 'd/m/Y') {
    return date($format, strtotime($date));
}

/**
 * Formate un timestamp
 */
function formatDateTime($datetime, $format = 'd/m/Y H:i') {
    return date($format, strtotime($datetime));
}

/**
 * Calcule la différence entre deux dates
 */
function dateDiff($date1, $date2) {
    $datetime1 = new DateTime($date1);
    $datetime2 = new DateTime($date2);
    return $datetime1->diff($datetime2);
}
