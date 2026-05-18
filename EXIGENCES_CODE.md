# Exigences de Code et Design - YASAMI PULSE

## Préambule

Ce document définit les exigences strictes pour le développement de YASAMI PULSE. Tout code doit être écrit avec le plus haut niveau de professionnalisme, en respectant les standards d'un expert fullstack et web designer avec 70 ans d'expérience. **ZÉRO TOLÉRANCE POUR LES ERREURS DE CODE.**

---

## 1. Charte Graphique et Couleurs

### 1.1 Palette de Couleurs Officielle (EXTRAITE DU STYLES.CSS)

#### Couleurs Principales
```css
/* Primary - Emerald Vert */
--primary: oklch(0.72 0.17 162);              /* #10b981 */
--primary-foreground: oklch(0.04 0 0);        /* Noir profond */
--primary-glow: oklch(0.78 0.16 180);        /* Vert lumineux */

/* Secondary - Slate */
--secondary: oklch(0.18 0.01 240);           /* Gris bleuté */
--secondary-foreground: oklch(0.93 0.01 240); /* Blanc cassé */

/* Background - Noir Profond */
--background: oklch(0.04 0 0);              /* Noir presque pur */
--foreground: oklch(0.93 0.01 240);         /* Blanc cassé */

/* Card */
--card: oklch(0.08 0.01 240);                /* Gris très foncé */
--card-foreground: oklch(0.93 0.01 240);    /* Blanc cassé */

/* Accent */
--accent: oklch(0.16 0.01 240);             /* Gris foncé */
--accent-foreground: oklch(0.93 0.01 240);   /* Blanc cassé */

/* Muted */
--muted: oklch(0.14 0.01 240);              /* Gris foncé */
--muted-foreground: oklch(0.62 0.02 240);   /* Gris moyen */

/* Destructive - Rouge */
--destructive: oklch(0.65 0.24 25);         /* Rouge alerte */
--destructive-foreground: oklch(0.99 0 0);  /* Blanc pur */

/* Border & Input */
--border: oklch(1 0 0 / 0.08);              /* Blanc transparent 8% */
--input: oklch(1 0 0 / 0.06);               /* Blanc transparent 6% */
--ring: oklch(0.72 0.17 162);               /* Emerald vert */
```

#### Couleurs Admin (Néon)
```css
--admin-purple: oklch(0.66 0.22 305);       /* Violet néon */
--admin-amber: oklch(0.78 0.17 70);         /* Ambre néon */
--admin-rose: oklch(0.66 0.22 15);         /* Rose néon */
--admin-cyan: oklch(0.78 0.13 220);         /* Cyan néon */
```

#### Gradients
```css
--gradient-hero: radial-gradient(60% 50% at 50% 0%, oklch(0.72 0.17 162 / 0.18), transparent 70%);
--gradient-primary: linear-gradient(135deg, oklch(0.72 0.17 162), oklch(0.78 0.13 220));
--gradient-subtle: linear-gradient(180deg, oklch(0.04 0 0), oklch(0.06 0.01 240));
```

#### Shadows
```css
--shadow-elegant: 0 18px 50px -20px oklch(0 0 0 / 0.8);
--shadow-glow: 0 0 35px oklch(0.72 0.17 162 / 0.45);
--shadow-card: 0 1px 0 oklch(1 0 0 / 0.04) inset, 0 12px 40px -16px oklch(0 0 0 / 0.6);
```

#### Chart Colors
```css
--chart-1: oklch(0.72 0.17 162);             /* Emerald */
--chart-2: oklch(0.78 0.13 220);             /* Cyan */
--chart-3: oklch(0.66 0.22 305);            /* Purple */
--chart-4: oklch(0.78 0.17 70);             /* Amber */
--chart-5: oklch(0.66 0.22 15);             /* Rose */
```

### 1.2 Règles d'Utilisation des Couleurs

#### OBLIGATOIRE
- ✅ **TOUJOURS** utiliser les variables CSS définies dans `:root`
- ✅ **JAMAIS** hardcoder des valeurs hexadécimales (sauf pour les tests)
- ✅ **TOUJOURS** utiliser `var(--color-name)` dans le code
- ✅ **RESPECTER** la hiérarchie sémantique des couleurs
- ✅ **UTILISER** `--primary` pour les actions principales
- ✅ **UTILISER** `--destructive` pour les actions destructives
- ✅ **UTILISER** `--secondary` pour les actions secondaires

#### INTERDIT
- ❌ **JAMAIS** créer de nouvelles couleurs sans validation
- ❌ **JAMAIS** utiliser des couleurs qui ne sont pas dans la palette
- ❌ **JAMAIS** modifier les variables CSS existantes
- ❌ **JAMAIS** utiliser des couleurs vives non autorisées
- ❌ **JAMAIS** utiliser du blanc pur (#ffffff) sauf pour `--destructive-foreground`

### 1.3 Typographie

#### Fonts
```css
--font-sans: 'Inter', system-ui, sans-serif;
--font-display: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
```

#### Règles Typographiques
- ✅ **Inter** pour tout le corps de texte
- ✅ **JetBrains Mono** pour les données techniques, KPIs, code
- ✅ **Font weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)
- ✅ **Line height**: 1.5 pour le corps, 1.2 pour les titres
- ✅ **Letter spacing**: -0.02em pour les titres larges

---

## 2. Standards de Code

### 2.1 TypeScript Strict

#### Configuration
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

#### Règles
- ✅ **TOUJOURS** typer toutes les variables
- ✅ **TOUJOURS** typer les retours de fonction
- ✅ **TOUJOURS** typer les props des composants
- ✅ **JAMAIS** utiliser `any`
- ✅ **JAMAIS** utiliser `@ts-ignore` (sauf cas extrême justifié)
- ✅ **PRÉFÉRER** les interfaces sur les types pour les objets
- ✅ **UTILISER** les enums pour les valeurs constantes

### 2.2 React Best Practices

#### Composants
```typescript
// ✅ CORRECT
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'destructive';
  size: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({ variant, size, children, onClick, disabled }: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-lg font-semibold transition-all",
        variantStyles[variant],
        sizeStyles[size]
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// ❌ INCORRECT
export function Button(props: any) {
  return <button {...props} />;
}
```

#### Hooks
- ✅ **TOUJOURS** utiliser des hooks personnalisés pour la logique réutilisable
- ✅ **TOUJOURS** typer les retours des hooks
- ✅ **JAMAIS** appeler des hooks conditionnellement
- ✅ **JAMAIS** utiliser des hooks dans des boucles
- ✅ **UTILISER** `useCallback` pour les fonctions passées aux enfants
- ✅ **UTILISER** `useMemo` pour les calculs coûteux

#### Performance
- ✅ **UTILISER** `React.memo` pour les composants qui ne re-rendent pas souvent
- ✅ **UTILISER** `useMemo` pour les objets/arrays passés aux props
- ✅ **ÉVITER** les re-renders inutiles
- ✅ **LAZY LOADING** pour les routes et composants lourds
- ✅ **CODE SPLITTING** automatique via TanStack Router

### 2.3 Clean Code

#### Nommage
- ✅ **Composants**: PascalCase (`UserProfile.tsx`)
- ✅ **Fonctions**: camelCase (`getUserData`)
- ✅ **Constantes**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- ✅ **Types/Interfaces**: PascalCase (`UserData`)
- ✅ **Variables**: camelCase (`userName`)
- ✅ **Descriptif**: Le nom doit décrire ce que fait la fonction/variable

#### Structure de Fonction
```typescript
// ✅ CORRECT
async function createUser(data: CreateUserRequest): Promise<User> {
  // 1. Validation
  const validated = validateUserRequest(data);
  
  // 2. Transformation
  const transformed = transformUserData(validated);
  
  // 3. Appel API
  const response = await api.post('/users', transformed);
  
  // 4. Traitement réponse
  return processUserResponse(response);
}

// ❌ INCORRECT
async function createUser(data: any) {
  return await api.post('/users', data);
}
```

#### Commentaires
- ✅ **COMMENTER** uniquement la logique complexe
- ✅ **COMMENTER** les "pourquoi" pas les "quoi"
- ✅ **JSDoc** pour les fonctions exportées
- ❌ **ÉVITER** les commentaires évidents

### 2.4 Gestion des Erreurs

#### Try-Catch
```typescript
// ✅ CORRECT
async function fetchUser(id: string) {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response?.status === 404) {
        throw new UserNotFoundError(id);
      }
      throw new ApiError(error.message);
    }
    throw new UnexpectedError(error);
  }
}

// ❌ INCORRECT
async function fetchUser(id: string) {
  return await api.get(`/users/${id}`);
}
```

#### Types d'Erreurs
- ✅ **CRÉER** des classes d'erreur personnalisées
- ✅ **GÉRER** tous les cas d'erreur
- ✅ **LOGUER** les erreurs pour le debugging
- ✅ **AFFICHER** des messages utilisateur clairs

---

## 3. UI/UX Exceptionnelle

### 3.1 Principes de Design

#### Hiérarchie Visuelle
- ✅ **CONTRASTE** suffisant entre les éléments (WCAG AA minimum)
- ✅ **TAILLE** proportionnelle à l'importance
- ✅ **POSITION** stratégique des éléments importants
- ✅ **ESPACE** blanc suffisant pour la respiration

#### Feedback Utilisateur
- ✅ **TOUJOURS** fournir un feedback pour chaque action
- ✅ **LOADING STATES** pour toutes les actions asynchrones
- ✅ **ERROR STATES** clairs et actionnables
- ✅ **SUCCESS STATES** visibles et gratifiants
- ✅ **HOVER STATES** sur tous les éléments interactifs
- ✅ **FOCUS STATES** visibles pour l'accessibilité

#### Micro-interactions
- ✅ **TRANSITIONS** fluides (300-500ms)
- ✅ **EASING** naturel (cubic-bezier)
- ✅ **ANIMATIONS** subtiles, jamais distrayantes
- ✅ **PROGRESSIVE** enhancement

### 3.2 Responsive Design

#### Breakpoints
```css
/* Mobile First */
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Small desktops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large screens */
```

#### Règles
- ✅ **MOBILE FIRST** par défaut
- ✅ **TOUCH TARGETS** minimum 44x44px
- ✅ **READABLE TEXT** minimum 16px sur mobile
- ✅ **NO HORIZONTAL SCROLL** sur mobile
- ✅ **TESTER** sur tous les breakpoints

### 3.3 Accessibilité (a11y)

#### WCAG 2.1 AA
- ✅ **CONTRASTE** minimum 4.5:1 pour le texte normal
- ✅ **CONTRASTE** minimum 3:1 pour le texte large
- ✅ **KEYBOARD NAVIGATION** fonctionnelle
- ✅ **SCREEN READERS** compatibles
- ✅ **ARIA LABELS** sur les éléments interactifs
- ✅ **FOCUS INDICATORS** visibles
- ✅ **ALT TEXT** sur toutes les images

#### Implémentation
```typescript
// ✅ CORRECT
<button
  aria-label="Fermer le modal"
  onClick={onClose}
>
  <X aria-hidden="true" />
</button>

// ❌ INCORRECT
<button onClick={onClose}>
  <X />
</button>
```

### 3.4 Performance UI

#### Mesures
- ✅ **LCP** (Largest Contentful Paint) < 2.5s
- ✅ **FID** (First Input Delay) < 100ms
- ✅ **CLS** (Cumulative Layout Shift) < 0.1
- ✅ **TTI** (Time to Interactive) < 3.8s

#### Optimisations
- ✅ **LAZY LOADING** des images
- ✅ **COMPRESSION** des assets
- ✅ **MINIFICATION** du code
- ✅ **TREE SHAKING** des dépendances
- ✅ **CODE SPLITTING** intelligent

---

## 4. Architecture et Structure

### 4.1 Organisation des Dossiers

```
src/
├── components/
│   ├── dashboard/      # Composants spécifiques dashboard
│   ├── landing/        # Composants landing page
│   └── ui/             # Composants UI réutilisables (shadcn/ui)
├── hooks/              # Custom React hooks
├── integrations/       # Intégrations externes (Supabase, etc.)
├── lib/                # Utilitaires et helpers
│   ├── api.ts          # Client API
│   ├── supabase.ts     # Client Supabase
│   └── utils.ts        # Fonctions utilitaires
├── routes/             # Pages (TanStack Router)
├── styles.css          # Styles globaux
├── router.tsx          # Configuration routeur
└── types/              # Types TypeScript globaux
```

### 4.2 Séparation des Préoccupations

#### Composants
- ✅ **PRESENTATION**: Composants purs, sans logique métier
- ✅ **CONTAINER**: Composants avec logique métier
- ✅ **LAYOUT**: Composants de structure
- ✅ **UI**: Composants réutilisables (button, input, etc.)

#### Hooks
- ✅ **DATA FETCHING**: `useQuery`, `useMutation`
- ✅ **FORMS**: `useForm` avec validation
- ✅ **AUTH**: `useAuth`, `useUser`
- ✅ **THEME**: `useTheme`

### 4.3 State Management

#### Règles
- ✅ **LOCAL STATE**: useState pour l'état local
- ✅ **SERVER STATE**: TanStack Query pour les données serveur
- ✅ **GLOBAL STATE**: Context API pour l'état global
- ✅ **FORM STATE**: React Hook Form pour les formulaires
- ❌ **ÉVITER** Redux/Zustand sauf nécessité avérée

---

## 5. API et Backend

### 5.1 Client API

#### Structure
```typescript
// lib/api.ts
import { createClient } from './supabase';

const supabase = createClient();

export const api = {
  // Auth
  auth: {
    login: (email: string, password: string) => 
      supabase.auth.signInWithPassword({ email, password }),
    logout: () => supabase.auth.signOut(),
    register: (data: RegisterData) => 
      supabase.auth.signUp(data),
  },
  
  // Employees
  employees: {
    list: () => supabase.from('employees').select('*'),
    get: (id: string) => supabase.from('employees').select('*').eq('id', id).single(),
    create: (data: CreateEmployee) => supabase.from('employees').insert(data),
    update: (id: string, data: UpdateEmployee) => 
      supabase.from('employees').update(data).eq('id', id),
    delete: (id: string) => supabase.from('employees').delete().eq('id', id),
  },
  
  // ... autres endpoints
};
```

### 5.2 Types API

#### Typage Strict
```typescript
// types/api.ts
export interface Employee {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: EmployeeRole;
  department: Department;
  created_at: string;
  updated_at: string;
}

export interface CreateEmployee {
  first_name: string;
  last_name: string;
  email: string;
  role: EmployeeRole;
  department: Department;
}

export interface UpdateEmployee extends Partial<CreateEmployee> {}

export enum EmployeeRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  EMPLOYEE = 'employee',
}

export enum Department {
  SECURITY = 'security',
  BTP = 'btp',
  ADMINISTRATION = 'administration',
  LOGISTICS = 'logistics',
}
```

### 5.3 Error Handling API

#### Centralisé
```typescript
// lib/errors.ts
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public code?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export class NetworkError extends ApiError {
  constructor(message = 'Network error') {
    super(message, 0, 'NETWORK_ERROR');
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, public fields: Record<string, string>) {
    super(message, 400, 'VALIDATION_ERROR');
  }
}
```

---

## 6. Sécurité

### 6.1 Authentification

#### Règles
- ✅ **TOUJOURS** vérifier la session avant les actions sensibles
- ✅ **TOUJOURS** utiliser les RLS (Row Level Security) Supabase
- ✅ **JAMAIS** stocker les tokens dans le localStorage
- ✅ **JAMAIS** exposer les secrets côté client
- ✅ **TOUJOURS** rafraîchir les tokens automatiquement

### 6.2 Authorization

#### RBAC
```typescript
// lib/auth.ts
export function canAccess(resource: string, action: string, user: User): boolean {
  const permissions = getPermissions(user.role);
  return permissions.some(p => 
    p.resource === resource && p.actions.includes(action)
  );
}

// Utilisation
if (!canAccess('employees', 'delete', user)) {
  throw new UnauthorizedError();
}
```

### 6.3 Data Validation

#### Zod Schema
```typescript
// lib/validations.ts
import { z } from 'zod';

export const createEmployeeSchema = z.object({
  first_name: z.string().min(2).max(50),
  last_name: z.string().min(2).max(50),
  email: z.string().email(),
  role: z.enum(['admin', 'manager', 'employee']),
  department: z.enum(['security', 'btp', 'administration', 'logistics']),
});

// Utilisation
const validated = createEmployeeSchema.parse(data);
```

---

## 7. Testing

### 7.1 Unit Tests

#### Vitest
```typescript
// components/__tests__/Button.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Button } from '../Button';

describe('Button', () => {
  it('renders children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('applies primary variant styles', () => {
    const { container } = render(
      <Button variant="primary">Click me</Button>
    );
    expect(container.firstChild).toHaveClass('bg-primary');
  });
});
```

### 7.2 Integration Tests

#### React Testing Library
- ✅ **TESTER** les comportements utilisateur
- ✅ **ÉVITER** les tests d'implémentation
- ✅ **UTILISER** des requêtes accessibles
- ✅ **MOCK** les appels API

### 7.3 E2E Tests

#### Playwright
```typescript
// e2e/auth.spec.ts
import { test, expect } from '@playwright/test';

test('user can login', async ({ page }) => {
  await page.goto('/login');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/dashboard');
});
```

---

## 8. Documentation

### 8.1 Code Documentation

#### JSDoc
```typescript
/**
 * Récupère les données d'un employé par son ID
 * @param id - L'identifiant unique de l'employé
 * @returns Les données de l'employé
 * @throws {UserNotFoundError} Si l'employé n'existe pas
 * @throws {ApiError} Si une erreur survient lors de l'appel API
 */
async function getEmployee(id: string): Promise<Employee> {
  // ...
}
```

### 8.2 Component Documentation

#### Props Documentation
```typescript
interface CardProps {
  /** Le titre de la carte */
  title: string;
  /** Le contenu de la carte */
  children: React.ReactNode;
  /** La variante visuelle de la carte */
  variant?: 'default' | 'elevated' | 'outlined';
  /** Fonction appelée au clic sur la carte */
  onClick?: () => void;
}
```

### 8.3 README

#### Structure
```markdown
# Nom du Composant

## Description
Brève description du composant et de son utilité.

## Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| title | string | - | Le titre |

## Exemple d'utilisation
\`\`\`tsx
<Card title="Mon titre">
  Contenu
</Card>
\`\`\`

## Accessibilité
Notes sur l'accessibilité.
```

---

## 9. Git et Workflow

### 9.1 Conventions de Commit

#### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

#### Types
- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Documentation
- `style`: Style/formatting (sans changement de code)
- `refactor`: Refactorisation
- `test`: Tests
- `chore`: Maintenance

#### Exemples
```
feat(auth): add OAuth2 login support

- Add Google OAuth provider
- Add Facebook OAuth provider
- Update auth UI to show OAuth options

Closes #123
```

### 9.2 Branch Strategy

#### Git Flow
- `main`: Production
- `develop`: Développement
- `feature/*`: Nouvelles fonctionnalités
- `bugfix/*`: Corrections de bugs
- `hotfix/*`: Corrections urgentes en production

### 9.3 Code Review

#### Checklist
- ✅ Le code respecte les standards de ce document
- ✅ Le code est testé
- ✅ Le code est documenté
- ✅ Le code est performant
- ✅ Le code est accessible
- ✅ Le code est sécurisé
- ✅ Le code suit les principes SOLID

---

## 10. Performance

### 10.1 Optimisations

#### Bundle Size
- ✅ **ANALYSER** le bundle régulièrement
- ✅ **ÉLIMINER** les dépendances inutiles
- ✅ **TREE SHAKE** automatique
- ✅ **LAZY LOAD** les routes
- ✅ **DYNAMIC IMPORT** pour les composants lourds

#### Runtime
- ✅ **VIRTUAL SCROLL** pour les longues listes
- ✅ **MEMOIZATION** des calculs coûteux
- ✅ **DEBOUNCE** des événements fréquents
- ✅ **THROTTLE** des appels API
- ✅ **OPTIMISTIC UPDATES** pour l'UX

### 10.2 Monitoring

#### Metrics
- ✅ **TRACKER** les Core Web Vitals
- ✅ **SURVEILLER** les erreurs runtime
- ✅ **ANALYSER** les performances API
- ✅ **MESURER** le temps de chargement

---

## 11. Checklist Avant Commit

### 11.1 Code Quality
- [ ] Le code compile sans erreurs
- [ ] Le code passe tous les tests
- [ ] Le code respecte les standards ESLint
- [ ] Le code est formaté avec Prettier
- [ ] Le code n'a pas de console.log
- [ ] Le code n'a pas de code commenté

### 11.2 Design
- [ ] Les couleurs respectent la charte graphique
- [ ] Le design est responsive
- [ ] L'accessibilité est respectée
- [ ] Les animations sont fluides
- [ ] Les contrastes sont suffisants

### 11.3 Performance
- [ ] Pas de re-renders inutiles
- [ ] Pas de fuites de mémoire
- [ ] Les images sont optimisées
- [ ] Le bundle size est acceptable

### 11.4 Sécurité
- [ ] Pas de secrets exposés
- [ ] Les inputs sont validés
- [ ] Les permissions sont vérifiées
- [ ] Les données sont sanitizées

---

## 12. Outils et Configuration

### 12.1 ESLint

#### Configuration
```javascript
// eslint.config.js
export default [
  {
    rules: {
      'no-console': 'error',
      'no-debugger': 'error',
      'no-unused-vars': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
];
```

### 12.2 Prettier

#### Configuration
```javascript
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

### 12.3 TypeScript

#### Configuration
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "strict": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "skipLibCheck": true
  }
}
```

---

## 13. Principes SOLID

### 13.1 Single Responsibility
- ✅ **CHAQUE** composant/fonction a une seule responsabilité
- ✅ **ÉVITER** les composants monolithiques
- ✅ **DÉCOMPOSER** en petites unités réutilisables

### 13.2 Open/Closed
- ✅ **OUVERT** à l'extension
- ✅ **FERMÉ** à la modification
- ✅ **UTILISER** la composition sur l'héritage

### 13.3 Liskov Substitution
- ✅ **SOUS-TYPES** substituables aux types de base
- ✅ **RESPECTER** les contrats des interfaces

### 13.4 Interface Segregation
- ✅ **INTERFACES** spécifiques et petites
- ✅ **ÉVITER** les interfaces géantes

### 13.5 Dependency Inversion
- ✅ **DÉPENDRE** des abstractions, pas des implémentations
- ✅ **INJECTER** les dépendances

---

## 14. Anti-Patterns à Éviter

### 14.1 React
- ❌ **Props Drilling**: Utiliser le Context
- ❌ **Huge Components**: Décomposer en sous-composants
- ❌ **useEffect pour tout**: Préférer les événements
- ❌ **Inline Functions**: Créer des handlers stables
- ❌ **Index comme clé**: Utiliser des IDs uniques

### 14.2 TypeScript
- ❌ **any**: Toujours typer
- ❌ **as**: Éviter les assertions de type
- ❌ **!**: Éviter l'opérateur non-null
- ❌ **Types dupliqués**: Créer des types partagés

### 14.3 Performance
- ❌ **Re-renders inutiles**: Optimiser avec memo
- ❌ **Calculs dans le render**: Utiliser useMemo
- ❌ **Fonctions dans le render**: Utiliser useCallback
- ❌ **État global inutile**: Préférer l'état local

### 14.4 Sécurité
- ❌ **eval()**: Jamais utiliser
- ❌ **innerHTML**: Préférer textContent
- ❌ **localStorage sensible**: Utiliser httpOnly cookies
- ❌ **Client-side secrets**: Jamais exposer

---

## 15. Conclusion

Ces exigences sont **OBLIGATOIRES** pour tout développement sur YASAMI PULSE. Tout code qui ne respecte pas ces standards sera **REJETÉ**.

**Rappel**: Agissez avec le plus haut niveau de professionnalisme, comme un expert avec 70 ans d'expérience. Chaque ligne de code doit être parfaite, chaque design doit être exceptionnel, chaque interaction doit être fluide.

**ZÉRO COMPROMIS SUR LA QUALITÉ.**

---

**Version**: 1.0  
**Date**: 14 mai 2026  
**Statut**: En vigueur
