<?php
/**
 * API Authentification - YASAMI PULSE
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../includes/functions.php';

header('Content-Type: application/json');

$action = $_POST['action'] ?? '';

switch ($action) {
    case 'login':
        login();
        break;
    case 'register':
        register();
        break;
    default:
        jsonResponse(['error' => 'Action non reconnue'], 400);
}

function login() {
    global $pdo;
    
    $email = sanitize($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    
    if (empty($email) || empty($password)) {
        jsonResponse(['error' => 'Email et mot de passe requis'], 400);
    }
    
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? AND is_active = 1");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if (!$user || !verifyPassword($password, $user['password_hash'])) {
        jsonResponse(['error' => 'Email ou mot de passe incorrect'], 401);
    }
    
    // Mettre à jour last_login_at
    $stmt = $pdo->prepare("UPDATE users SET last_login_at = NOW() WHERE id = ?");
    $stmt->execute([$user['id']]);
    
    // Créer la session
    loginUser($user['id']);
    
    // Générer un token
    $token = generateToken($user['id']);
    
    jsonResponse([
        'success' => true,
        'token' => $token,
        'user' => [
            'id' => $user['id'],
            'email' => $user['email'],
            'first_name' => $user['first_name'],
            'last_name' => $user['last_name'],
            'role' => $user['role'],
            'company_id' => $user['company_id']
        ]
    ]);
}

function register() {
    global $pdo;
    
    $email = sanitize($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $first_name = sanitize($_POST['first_name'] ?? '');
    $last_name = sanitize($_POST['last_name'] ?? '');
    $phone = sanitize($_POST['phone'] ?? '');
    
    if (empty($email) || empty($password) || empty($first_name) || empty($last_name)) {
        jsonResponse(['error' => 'Tous les champs sont requis'], 400);
    }
    
    if (!isValidEmail($email)) {
        jsonResponse(['error' => 'Email invalide'], 400);
    }
    
    if (strlen($password) < PASSWORD_MIN_LENGTH) {
        jsonResponse(['error' => 'Le mot de passe doit contenir au moins ' . PASSWORD_MIN_LENGTH . ' caractères'], 400);
    }
    
    // Vérifier si l'email existe déjà
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        jsonResponse(['error' => 'Email déjà utilisé'], 400);
    }
    
    // Créer l'utilisateur
    $userId = generateUUID();
    $passwordHash = hashPassword($password);
    
    $stmt = $pdo->prepare("
        INSERT INTO users (id, email, password_hash, first_name, last_name, phone)
        VALUES (?, ?, ?, ?, ?, ?)
    ");
    $stmt->execute([$userId, $email, $passwordHash, $first_name, $last_name, $phone]);
    
    // Créer la session
    loginUser($userId);
    
    // Générer un token
    $token = generateToken($userId);
    
    jsonResponse([
        'success' => true,
        'token' => $token,
        'user' => [
            'id' => $userId,
            'email' => $email,
            'first_name' => $first_name,
            'last_name' => $last_name
        ]
    ]);
}
