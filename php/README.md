# YASAMI PULSE - Version PHP

Application de gestion de présence et d'évaluation d'employés développée en PHP avec Tailwind CSS.

## Prérequis

- XAMPP (Apache + MySQL)
- PHP 7.4 ou supérieur
- Navigateur web moderne

## Installation

### 1. Démarrer XAMPP

1. Ouvrez le **XAMPP Control Panel**
2. Cliquez sur **Start** pour:
   - Apache
   - MySQL

### 2. Importer la base de données

1. Allez sur http://localhost/phpmyadmin
2. Cliquez sur l'onglet **Importer**
3. Sélectionnez `php/database/schema.sql`
4. Cliquez sur **Exécuter**

### 3. Configurer l'application

Le fichier `php/config/config.php` est déjà configuré pour XAMPP par défaut:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=yasami_pulse
```

Si votre MySQL a un mot de passe, modifiez `DB_PASS` dans `php/config/config.php`.

### 4. Déployer l'application

Option A: Via XAMPP htdocs
```bash
# Copier le dossier php dans htdocs
xcopy php C:\xampp\htdocs\yasami-pulse /E /I
```

Option B: Via lien symbolique
```bash
mklink /D C:\xampp\htdocs\yasami-pulse "c:\Users\user\Downloads\yasami-pulse-main\php"
```

### 5. Accéder à l'application

Ouvrez votre navigateur sur: http://localhost/yasami-pulse/

## Comptes de démonstration

- **Email:** admin@yasami.com
- **Mot de passe:** password

## Structure du projet

```
php/
├── config/
│   ├── config.php       # Configuration générale
│   └── database.php     # Connexion MySQL
├── database/
│   └── schema.sql       # Schéma MySQL
├── includes/
│   └── functions.php    # Fonctions utilitaires
├── api/
│   └── auth.php          # API d'authentification
├── pages/
│   ├── login.php        # Page de connexion
│   ├── signup.php       # Page d'inscription
│   ├── dashboard.php    # Dashboard principal
│   ├── track.php        # Module Track
│   ├── brain.php        # Module Brain (IVE)
│   └── employees.php    # Module Employees
└── index.php            # Point d'entrée
```

## Modules

### Track
Suivi des pointages et de la présence des employés.

### Brain (IVE)
Intelligence Value Evaluation - Évaluation de la performance des employés.

### Employees
Gestion des employés (CRUD).

## Sécurité

- Les mots de passe sont hashés avec BCRYPT
- Sessions PHP sécurisées
- Protection XSS avec htmlspecialchars
- Validation des entrées utilisateur

## Personnalisation

### Modifier le JWT Secret

Dans `php/config/config.php`, modifiez:
```php
define('JWT_SECRET', 'votre_secret_personnel_ici');
```

### Modifier la durée de session

Dans `php/config/config.php`, modifiez:
```php
define('SESSION_LIFETIME', 86400); // en secondes
```

## Support

Pour toute question ou problème, consultez la documentation ou contactez l'équipe de développement.
