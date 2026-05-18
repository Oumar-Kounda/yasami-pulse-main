# Guide d'Installation MySQL (XAMPP)

## Étape 1: Démarrer XAMPP

1. Ouvrez le **XAMPP Control Panel**
2. Cliquez sur **Start** pour:
   - Apache
   - MySQL

## Étape 2: Accéder à phpMyAdmin

1. Ouvrez votre navigateur
2. Allez sur: http://localhost/phpmyadmin
3. Connectez-vous (root, pas de mot de passe par défaut)

## Étape 3: Importer le Schéma

### Option A: Via phpMyAdmin (Recommandé)

1. Cliquez sur l'onglet **Importer**
2. Cliquez sur **Choisir un fichier**
3. Sélectionnez `database/schema.sql`
4. Cliquez sur **Exécuter**

### Option B: Via Ligne de Commande

```bash
cd C:\xampp\mysql\bin
mysql -u root < "C:\Users\user\Downloads\yasami-pulse-main\database\schema.sql"
```

## Étape 4: Vérifier l'Installation

1. Dans phpMyAdmin, vous devriez voir la base de données `yasami_pulse`
2. Cliquez sur `yasami_pulse`
3. Vérifiez que toutes les tables sont créées:
   - companies
   - users
   - employees
   - attendance_records
   - zones
   - tasks
   - projects
   - ive_scores
   - conflicts
   - etc.

## Étape 5: Créer un Utilisateur MySQL (Optionnel)

Pour plus de sécurité, créez un utilisateur dédié:

```sql
CREATE USER 'yasami'@'localhost' IDENTIFIED BY 'votre_mot_de_passe';
GRANT ALL PRIVILEGES ON yasami_pulse.* TO 'yasami'@'localhost';
FLUSH PRIVILEGES;
```

## Étape 6: Configurer l'Application

Mettez à jour le fichier `.env`:

```env
# MySQL (XAMPP)
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=yasami_pulse

# Si vous avez créé un utilisateur dédié:
# DB_USER=yasami
# DB_PASSWORD=votre_mot_de_passe
```

## Étape 7: Tester la Connexion

Une fois le backend créé, testez la connexion:

```bash
# Dans le dossier backend
npm test:db
```

## Dépannage

### Erreur: "Access denied for user 'root'@'localhost'"
- Le mot de passe MySQL est configuré
- Utilisez le mot de passe configuré dans XAMPP

### Erreur: "Unknown database 'yasami_pulse'"
- Le schéma n'a pas été importé
- Réimportez le fichier schema.sql

### Erreur: "Can't connect to MySQL server"
- Vérifiez que MySQL est démarré dans XAMPP
- Vérifiez que le port 3306 n'est pas bloqué

## Prochaines Étapes

Après l'installation de la base de données MySQL:

1. Créer le backend API (Node.js/Express)
2. Configurer la connexion MySQL
3. Mettre à jour les hooks d'authentification
4. Tester l'application
