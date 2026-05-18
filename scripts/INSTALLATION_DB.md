# Guide d'Installation de la Base de Données

## Option 1: Via le Dashboard Supabase (Recommandé)

### Étape 1: Accéder au Dashboard
1. Allez sur [app.supabase.com](https://app.supabase.com)
2. Sélectionnez votre projet `bbumttfzxtvkgvxgubwc`
3. Cliquez sur **SQL Editor** dans la sidebar gauche

### Étape 2: Importer le Schéma
1. Cliquez sur **New Query**
2. Copiez tout le contenu du fichier `supabase/schema.sql`
3. Collez-le dans l'éditeur SQL
4. Cliquez sur le bouton **Run** (ou appuyez sur `Ctrl + Enter`)

### Étape 3: Vérifier l'Installation
1. Cliquez sur **Database** dans la sidebar
2. Vérifiez que toutes les tables sont créées:
   - companies
   - profiles
   - employees
   - attendance_records
   - zones
   - tasks
   - projects
   - ive_scores
   - conflicts
   - etc.

---

## Option 2: Via PowerShell (Windows)

### Prérequis
- PostgreSQL installé avec psql dans le PATH
  - Téléchargez depuis: https://www.postgresql.org/download/windows/

### Étape 1: Définir les Variables d'Environnement
```powershell
$env:SUPABASE_DB_URL='postgresql://postgres:[VOTRE_MOT_DE_PASSE]@db.bbumttfzxtvkgvxgubwc.supabase.co:5432/postgres'
```

**Pour trouver votre mot de passe:**
1. Allez sur app.supabase.com
2. Sélectionnez votre projet
3. Settings → Database
4. Connection string → URI
5. Copiez le mot de passe après `://postgres:`

### Étape 2: Exécuter le Script
```powershell
cd C:\Users\user\Downloads\yasami-pulse-main
.\scripts\install-database.ps1
```

**Si vous avez une erreur d'exécution de script:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## Option 3: Via Supabase CLI

### Prérequis
- Supabase CLI installé
  ```bash
  npm install -g supabase
  ```

### Étape 1: Lier le Projet
```bash
supabase link --project-ref bbumttfzxtvkgvxgubwc
```

### Étape 2: Pousser le Schéma
```bash
# Copier le schema.sql dans le dossier migrations
cp supabase/schema.sql supabase/migrations/20240514_initial_schema.sql

# Pousser vers Supabase
supabase db push
```

---

## Après l'Installation

### Générer les Types TypeScript
Une fois le schéma importé, générez les types automatiquement:

```bash
supabase gen types typescript --linked > src/integrations/supabase/types.ts
```

Cela remplacera le fichier `src/integrations/supabase/types.ts` avec les types complets de votre base de données.

### Vérifier l'Application
1. Le serveur de développement devrait déjà être lancé sur http://localhost:8080/
2. Allez sur http://localhost:8080/signup pour tester l'inscription
3. Allez sur http://localhost:8080/login pour tester la connexion

---

## Dépannage

### Erreur: "relation does not exist"
- Le schéma n'a pas été importé correctement
- Réimportez le fichier SQL

### Erreur: "permission denied"
- Vérifiez que vous utilisez les bons credentials
- Vérifiez que l'utilisateur a les permissions nécessaires

### Erreur: "column does not exist"
- Le schéma est partiellement importé
- Supprimez toutes les tables et réimportez

### Pour supprimer tout et recommencer:
```sql
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
-- Réimportez ensuite le schema.sql
```

---

## Checklist

- [ ] Importer le schéma SQL dans Supabase
- [ ] Vérifier que toutes les tables sont créées
- [ ] Générer les types TypeScript
- [ ] Tester l'inscription sur /signup
- [ ] Tester la connexion sur /login
- [ ] Vérifier que le dashboard fonctionne
