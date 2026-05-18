# Backend YASAMI PULSE - Guide de Démarrage

## Prérequis

- Node.js (v18 ou supérieur)
- npm
- XAMPP avec MySQL démarré

## Installation

1. **Installer les dépendances**
```bash
cd backend
npm install
```

2. **Configurer les variables d'environnement**

Le fichier `.env` est déjà configuré pour XAMPP par défaut:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=yasami_pulse
```

Si votre MySQL a un mot de passe, modifiez `DB_PASSWORD`.

3. **Importer la base de données**

Suivez le guide dans `database/INSTALLATION_MYSQL.md`

## Démarrage

**Mode développement (avec auto-reload):**
```bash
npm run dev
```

**Mode production:**
```bash
npm start
```

Le serveur démarrera sur http://localhost:3001

## API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Vérifier le token

### Attendance
- `GET /api/attendance/today/:companyId` - Pointages du jour
- `GET /api/attendance/stats/:companyId` - Statistiques
- `POST /api/attendance/checkin` - Check-in
- `PUT /api/attendance/checkout/:id` - Check-out
- `GET /api/attendance/zones/:companyId` - Zones

### Employees
- `GET /api/employees/:companyId` - Liste des employés
- `POST /api/employees` - Créer un employé
- `PUT /api/employees/:id` - Mettre à jour
- `DELETE /api/employees/:id` - Supprimer

### Companies
- `GET /api/companies` - Liste des entreprises
- `GET /api/companies/:id` - Détails entreprise
- `POST /api/companies` - Créer entreprise
- `PUT /api/companies/:id` - Mettre à jour

## Test

Vérifiez que le backend fonctionne:
```bash
curl http://localhost:3001/api/health
```

Devrait retourner:
```json
{
  "status": "ok",
  "message": "YASAMI PULSE Backend API"
}
```

## Prochaines Étapes

Une fois le backend démarré:
1. Mettre à jour le frontend pour utiliser l'API
2. Tester l'authentification
3. Tester les fonctionnalités
