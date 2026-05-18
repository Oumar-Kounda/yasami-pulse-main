/**
 * Client Supabase
 * 
 * Ce fichier configure le client Supabase pour l'application YASAMI PULSE.
 * Il utilise les variables d'environnement pour la configuration.
 * 
 * @module lib/supabase
 */

import { createClient } from '@supabase/supabase-js';

/**
 * Configuration Supabase depuis les variables d'environnement
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/**
 * Validation de la configuration
 * Lance une erreur si les variables d'environnement ne sont pas définies
 */
if (!supabaseUrl) {
  throw new Error('VITE_SUPABASE_URL is not defined in environment variables');
}

if (!supabaseAnonKey) {
  throw new Error('VITE_SUPABASE_PUBLISHABLE_KEY is not defined in environment variables');
}

/**
 * Client Supabase principal
 * Utilisé pour toutes les interactions avec la base de données
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce',
  },
  db: {
    schema: 'public',
  },
  global: {
    headers: {
      'X-Client-Info': 'yasami-pulse',
    },
  },
});

/**
 * Type pour les erreurs Supabase
 */
export type SupabaseError = Error & {
  code?: string;
  details?: string;
  hint?: string;
};

/**
 * Fonction utilitaire pour vérifier si une erreur est une erreur Supabase
 */
export function isSupabaseError(error: unknown): error is SupabaseError {
  return error instanceof Error && 'code' in error;
}

/**
 * Fonction utilitaire pour extraire un message d'erreur utilisateur-friendly
 */
export function getErrorMessage(error: unknown): string {
  if (isSupabaseError(error)) {
    // Messages d'erreur courants
    const errorMessages: Record<string, string> = {
      '23505': 'Cette donnée existe déjà',
      '23503': 'Cette donnée est référencée par une autre entrée',
      '23502': 'Un champ requis est manquant',
      '42501': 'Vous n\'avez pas les permissions nécessaires',
      'PGRST116': 'Aucune donnée trouvée',
      'JWT_EXPIRED': 'Votre session a expiré, veuillez vous reconnecter',
      'INVALID_REFRESH_TOKEN': 'Votre session a expiré, veuillez vous reconnecter',
    };

    return errorMessages[error.code || ''] || error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Une erreur inattendue s\'est produite';
}

/**
 * Fonction utilitaire pour gérer les erreurs de manière cohérente
 */
export function handleSupabaseError(error: unknown, context?: string): never {
  const message = context ? `${context}: ${getErrorMessage(error)}` : getErrorMessage(error);
  console.error('[Supabase Error]', error);
  throw new Error(message);
}

export default supabase;
