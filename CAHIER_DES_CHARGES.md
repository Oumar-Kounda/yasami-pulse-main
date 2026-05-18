# Cahier des Charges - YASAMI PULSE

## 1. Présentation du Projet

### 1.1 Nom du Projet
YASAMI PULSE (anciennement YASAMI CORE+)

### 1.2 Description
Plateforme SaaS d'intelligence opérationnelle pour les PME africaines, permettant de piloter les équipes, les stocks et les ventes avec une précision chirurgicale.

### 1.3 Public Cible
- PME au Sénégal, Côte d'Ivoire, Cameroun, Mali
- Entreprises de 10 à 500 employés
- Secteurs : BTP, Sécurité, Logistique, Administration

### 1.4 Objectifs Principaux
- Centraliser la gestion des ressources humaines
- Automatiser le suivi de présence et productivité
- Fournir des analytics basés sur l'IVE (Indice Valeur Employé)
- Offrir une solution mobile-first adaptée au terrain africain

---

## 2. Architecture Technique

### 2.1 Stack Technologique

#### Frontend
- **Framework**: React 19.2.0
- **Routing**: TanStack Router 1.168.0
- **State Management**: TanStack Query 5.83.0
- **Styling**: TailwindCSS 4.2.1
- **UI Components**: Radix UI (shadcn/ui)
- **Charts**: Recharts 2.15.4
- **Forms**: React Hook Form 7.71.2 + Zod 3.24.2
- **Build Tool**: Vite 7.3.1
- **Language**: TypeScript 5.8.3

#### Backend
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Hosting**: Cloudflare Workers (wrangler.jsonc)
- **Real-time**: Supabase Realtime

#### Développement
- **Package Manager**: Bun
- **Linting**: ESLint 9.32.0 + Prettier 3.7.3
- **Type Checking**: TypeScript

### 2.2 Structure du Projet

```
src/
├── components/
│   ├── dashboard/      # Composants spécifiques au dashboard
│   ├── landing/        # Composants de la landing page
│   └── ui/             # Composants UI réutilisables (shadcn/ui)
├── hooks/              # Custom React hooks
├── integrations/       # Intégrations externes (Supabase, etc.)
├── lib/                # Utilitaires et fonctions helpers
├── routes/             # Pages de l'application
├── router.tsx          # Configuration du routeur
└── styles.css          # Styles globaux
```

### 2.3 Routes Principales

#### Pages Publiques
- `/` - Landing page
- `/features` - Page des fonctionnalités
- `/pricing` - Page de tarification
- `/contact` - Page de contact
- `/login` - Connexion
- `/signup` - Inscription

#### Pages Dashboard
- `/dashboard` - Vue d'ensemble
- `/dashboard/brain` - Analytics & IVE
- `/dashboard/track` - Suivi de présence
- `/dashboard/employees` - Gestion des employés
- `/dashboard/judge` - Arbitrage des conflits
- `/dashboard/projects` - Gestion des projets
- `/dashboard/sales` - Ventes
- `/dashboard/tasks` - Gestion des tâches
- `/dashboard/reports` - Rapports
- `/dashboard/settings` - Paramètres

#### Administration
- `/super-admin` - Administration globale

---

## 3. Fonctionnalités Détaillées

### 3.1 Module Dashboard (Vue d'ensemble)

**Objectif**: Fournir une vue synthétique de l'activité de l'entreprise

**Fonctionnalités**:
- **KPIs en temps réel**:
  - Nombre d'employés actifs
  - Taux de présence
  - Tâches en cours
  - Conflits ouverts
- **Graphique de présence**: Historique sur 30 jours
- **Top performers**: Classement IVE du mois
- **Activité récente**: Feed des dernières actions
  - Pointages d'arrivée
  - Tâches complétées
  - Plaintes déposées
  - Mises à jour IVE
  - Alertes de retard

**Indicateurs**:
- Taux de présence quotidien moyen: 94.2%
- Variation mensuelle des KPIs

### 3.2 Module Brain (IVE - Indice Valeur Employé)

**Objectif**: Évaluer et classer les employés selon leur performance

**Fonctionnalités**:
- **IVE Global**: Score moyen de l'entreprise (0-100)
- **Dimensions de l'IVE**:
  - Productivité (84%)
  - Discipline (91%)
  - Fiabilité (78%)
  - Impact (72%)
- **IVE par secteur**:
  - Sécurité (84)
  - BTP (79)
  - Administration (86)
  - Logistique (76)
- **Top performers**: Classement des meilleurs employés
- **Employés à risque**: Identification des employés avec IVE < 50
  - Alertes automatiques
  - Raisons de la baisse (retards, productivité, etc.)

**Algorithme IVE**:
- Calcul basé sur plusieurs facteurs pondérés
- Mise à jour en temps réel
- Historique des variations

### 3.3 Module Track (Suivi de Présence)

**Objectif**: Automatiser le pointage des employés

**Fonctionnalités**:
- **QR Code de pointage**:
  - Code unique par zone
  - Régénération quotidienne
  - Format: `yasami://chk/[ZONE]-[DATE]-[CODE]`
- **Zones de pointage**:
  - Siège · Dakar
  - Chantier Yoff
  - Entrepôt · Pikine
  - Zones personnalisables
- **Statistiques du jour**:
  - Présents
  - Retards
  - Absents
  - Heures supplémentaires
- **Tableau des pointages**:
  - Liste des employés
  - Heure de pointage
  - Zone
  - Statut (présent/retard/absent)
- **Export**: Téléchargement des données

**Géolocalisation**:
- Validation GPS (précision 99.9%)
- Consentement explicite (RGPD)
- Limitation aux zones autorisées

### 3.4 Module Employees

**Objectif**: Gérer le personnel de l'entreprise

**Fonctionnalités**:
- **Profil employé**:
  - Informations personnelles
  - Poste et département
  - Historique IVE
  - Statistiques de présence
- **Liste du personnel**:
  - Filtrage par secteur
  - Recherche
  - Tri par IVE
- **Actions**:
  - Ajout/Modification employé
  - Activation/Désactivation
  - Export des données

### 3.5 Module Judge (Arbitrage des Conflits)

**Objectif**: Gérer les litiges et sanctions de manière équitable

**Fonctionnalités**:
- **Dépôt de plainte**:
  - Type de conflit
  - Description
  - Pièces jointes
- **IA d'arbitrage V2.0**:
  - Analyse automatique
  - Recommandation de sanction
  - Historique des décisions
- **Suivi des sanctions**:
  - Contestations
  - Appels
  - Historique

### 3.6 Module Projects

**Objectif**: Gérer les projets de l'entreprise

**Fonctionnalités**:
- **Liste des projets**
- **Statut**: En cours, terminé, en attente
- **Assignation des employés**
- **Suivi de l'avancement**
- **Rapports par projet**

### 3.7 Module Sales

**Objectif**: Suivre les performances commerciales

**Fonctionnalités**:
- **Tableau de bord ventes**
- **KPIs commerciaux**:
  - Chiffre d'affaires
  - Taux de conversion
  - Panier moyen
- **Classement des vendeurs**
- **Objectifs vs Réalisations**

### 3.8 Module Tasks

**Objectif**: Gérer les tâches et missions

**Fonctionnalités**:
- **Création de tâches**
- **Assignation**
- **Échéances**
- **Statuts**: À faire, en cours, terminé
- **Priorités**
- **Suivi de completion**

### 3.9 Module Reports

**Objectif**: Générer des rapports analytiques

**Fonctionnalités**:
- **Rapports de présence**
- **Rapports IVE**
- **Rapports de productivité**
- **Export PDF/Excel**
- **Périodes personnalisables**

### 3.10 Module Settings

**Objectif**: Configurer l'application

**Fonctionnalités**:
- **Profil entreprise**
- **Zones de pointage**
- **Horaires de travail**
- **Règles IVE**
- **Notifications**
- **Intégrations**
- **Sécurité**

---

## 4. Expérience Utilisateur

### 4.1 Design System

**Couleurs principales**:
- Primary: Vert (#0d9488)
- Secondary: Orange/Amber
- Accent: Cyan
- Destructive: Rouge

**Typographie**:
- Font Display: Titres
- Font Sans: Corps de texte

**Composants**:
- Cartes avec ombres élégantes
- Gradients subtils
- Animations fluides
- Mode sombre/clair

### 4.2 Responsive Design

- **Mobile-first**: 100% fonctionnel sur smartphone
- **Tablet**: Optimisé pour iPad
- **Desktop**: Expérience complète

### 4.3 Performance

- **Temps de chargement**: < 2s
- **Mise à jour en temps réel**: < 500ms
- **Offline support**: Mode dégradé

---

## 5. Sécurité et Conformité

### 5.1 Sécurité

- **Chiffrement**: Données chiffrées au repos et en transit
- **Authentification**: Supabase Auth (2FA optionnel)
- **Autorisation**: RBAC (Role-Based Access Control)
- **Audit**: Logs des actions sensibles

### 5.2 RGPD

- **Consentement explicite**: Géolocalisation, données personnelles
- **Conservation**: 2 ans maximum
- **Droit à l'oubli**: Suppression des données
- **Portabilité**: Export des données

### 5.3 Multi-tenant

- **Isolation des données**: Séparation stricte par entreprise
- **Sandboxing**: Chaque PME dans son environnement
- **Scalability**: Support de milliers d'entreprises

---

## 6. Déploiement

### 6.1 Environnements

- **Développement**: Local + Vite dev server
- **Staging**: Cloudflare Workers
- **Production**: Cloudflare Workers + Supabase

### 6.2 CI/CD

- **Build**: `vite build`
- **Lint**: `eslint .`
- **Format**: `prettier --write .`
- **Test**: (à implémenter)

### 6.3 Monitoring

- **Logs**: Cloudflare Analytics
- **Errors**: Sentry (à intégrer)
- **Performance**: Web Vitals

---

## 7. Roadmap

### Phase 1 (Actuel)
- ✅ Dashboard principal
- ✅ Module IVE (Brain)
- ✅ Module Track (Présence)
- ✅ Landing page
- ✅ Authentification

### Phase 2 (Court terme)
- ⏳ Module Employees complet
- ⏳ Module Judge (IA d'arbitrage)
- ⏳ Module Tasks
- ⏳ Notifications push
- ⏳ Mode offline

### Phase 3 (Moyen terme)
- ⏳ Module Projects
- ⏳ Module Sales
- ⏳ Module Reports avancé
- ⏳ Intégration payroll
- ⏳ API publique

### Phase 4 (Long terme)
- ⏳ Application mobile native
- ⏳ IA prédictive
- ⏳ Marketplace d'intégrations
- ⏳ Version Enterprise

---

## 8. Indicateurs de Succès

### 8.1 KPIs Produit
- **Adoption**: 1.2K PME actives
- **Rétention**: > 85% après 6 mois
- **Engagement**: Utilisation quotidienne
- **Satisfaction**: NPS > 50

### 8.2 KPIs Techniques
- **Uptime**: > 99.9%
- **Performance**: < 2s load time
- **Bugs**: < 5 critiques/mois
- **Security**: 0 incidents

### 8.3 KPIs Business
- **CAC**: < $50
- **LTV**: > $500
- **MRR**: Croissance > 20%/mois
- **Churn**: < 5%/mois

---

## 9. Contraintes

### 9.1 Techniques
- Compatible navigateurs modernes (Chrome, Firefox, Safari)
- Fonctionnel avec connexion limitée
- Support des appareils low-end

### 9.2 Légales
- Conformité RGPD
- Lois locales sur les données personnelles
- Respect du droit du travail africain

### 9.3 Budgétaires
- Coût hébergement: < $500/mois pour 1000 PME
- Scalabilité horizontale
- Optimisation des coûts Supabase

---

## 10. Livrables

### 10.1 Code Source
- Repository Git complet
- Documentation technique
- Tests unitaires et E2E

### 10.2 Documentation
- Guide d'installation
- Guide utilisateur
- API Documentation
- Changelog

### 10.3 Support
- Centre d'aide
- Tutoriels vidéo
- Support email/chat
- SLA: 24h réponse

---

## 11. Conclusion

YASAMI PULSE est une plateforme innovante adaptée aux réalités des PME africaines. Grâce à son approche mobile-first, son IVE propriétaire et son architecture multi-tenant, elle permet aux entreprises de prendre des décisions RH basées sur la donnée avec une précision chirurgicale.

Le projet utilise des technologies modernes et éprouvées (React, Supabase, TanStack) pour garantir performance, sécurité et scalabilité.

---

**Version**: 1.0  
**Date**: 24 avril 2026  
**Auteur**: Équipe YASAMI  
**Statut**: En développement
