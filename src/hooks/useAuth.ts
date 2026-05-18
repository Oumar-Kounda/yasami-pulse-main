/**
 * Hook d'authentification
 * 
 * Ce hook gère l'authentification des utilisateurs avec le backend API.
 * Il fournit des fonctions pour login, signup, logout, et gestion de session.
 * 
 * @module hooks/useAuth
 */

import { useState, useEffect, useCallback } from 'react';
import { authApi } from '@/lib/api/client';
import { UserRole } from '@/types/database';

interface AuthState {
  user: any;
  loading: boolean;
  error: string | null;
}

interface UseAuthReturn extends AuthState {
  signIn: (credentials: { email: string; password: string }) => Promise<void>;
  signUp: (credentials: { 
    email: string;
    password: string;
    first_name: string; 
    last_name: string;
    phone?: string;
  }) => Promise<void>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
  hasRole: (role: UserRole) => boolean;
}

/**
 * Hook principal d'authentification
 */
export function useAuth(): UseAuthReturn {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  });

  /**
   * Initialise l'état d'authentification au chargement
   */
  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (token) {
      authApi.me()
        .then(({ user }) => {
          setState({ user, loading: false, error: null });
        })
        .catch(() => {
          localStorage.removeItem('token');
          setState({ user: null, loading: false, error: null });
        });
    } else {
      setState({ user: null, loading: false, error: null });
    }
  }, []);

  /**
   * Connexion utilisateur
   */
  const signIn = useCallback(async (credentials: { email: string; password: string }) => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const { token, user } = await authApi.login(credentials);
      localStorage.setItem('token', token);
      setState({ user, loading: false, error: null });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to sign in';
      setState(prev => ({ ...prev, loading: false, error: message }));
      throw error;
    }
  }, []);

  /**
   * Inscription utilisateur
   */
  const signUp = useCallback(async (
    credentials: { 
      email: string;
      password: string;
      first_name: string; 
      last_name: string;
      phone?: string;
    }
  ) => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const { token, user } = await authApi.register(credentials);
      localStorage.setItem('token', token);
      setState({ user, loading: false, error: null });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to sign up';
      setState(prev => ({ ...prev, loading: false, error: message }));
      throw error;
    }
  }, []);

  /**
   * Déconnexion utilisateur
   */
  const signOut = useCallback(async () => {
    localStorage.removeItem('token');
    setState({ user: null, loading: false, error: null });
  }, []);

  /**
   * Vérifie si l'utilisateur a un rôle spécifique
   */
  const hasRole = useCallback((role: UserRole): boolean => {
    return state.user?.role === role;
  }, [state.user?.role]);

  return {
    ...state,
    signIn,
    signUp,
    signOut,
    isAuthenticated: !!state.user,
    hasRole,
  };
}

/**
 * Hook simplifié pour vérifier si l'utilisateur est authentifié
 */
export function useIsAuthenticated(): boolean {
  const { isAuthenticated, loading } = useAuth();
  return isAuthenticated && !loading;
}

/**
 * Hook pour récupérer l'utilisateur actuel
 */
export function useCurrentUser(): any {
  const { user } = useAuth();
  return user;
}
