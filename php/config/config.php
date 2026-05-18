<?php
/**
 * Configuration générale - YASAMI PULSE
 */

// Configuration de la base de données
define('DB_HOST', 'localhost');
define('DB_PORT', 3306);
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'yasami_pulse');

// Configuration de l'application
define('APP_NAME', 'YASAMI PULSE');
define('APP_URL', 'http://localhost/yasami-pulse/php');
define('APP_VERSION', '1.0.0');

// Configuration de session
define('SESSION_LIFETIME', 86400); // 24 heures

// Configuration de sécurité
define('PASSWORD_MIN_LENGTH', 8);
define('JWT_SECRET', 'votre_jwt_secret_ici_changez_en_production');

// Fuseau horaire
date_default_timezone_set('Europe/Paris');
