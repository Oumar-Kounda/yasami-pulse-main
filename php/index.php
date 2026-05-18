<?php
/**
 * Point d'entrée principal - YASAMI PULSE
 */

session_start();

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

// Router simple
$page = $_GET['page'] ?? 'dashboard';
$action = $_GET['action'] ?? '';

// Vérifier l'authentification
if (!isAuthenticated() && $page !== 'login' && $page !== 'signup') {
    header('Location: index.php?page=login');
    exit;
}

// Charger la page correspondante
switch ($page) {
    case 'login':
        require_once __DIR__ . '/pages/login.php';
        break;
    case 'signup':
        require_once __DIR__ . '/pages/signup.php';
        break;
    case 'dashboard':
        require_once __DIR__ . '/pages/dashboard.php';
        break;
    case 'track':
        require_once __DIR__ . '/pages/track.php';
        break;
    case 'brain':
        require_once __DIR__ . '/pages/brain.php';
        break;
    case 'employees':
        require_once __DIR__ . '/pages/employees.php';
        break;
    case 'logout':
        session_destroy();
        header('Location: index.php?page=login');
        break;
    default:
        require_once __DIR__ . '/pages/dashboard.php';
        break;
}
