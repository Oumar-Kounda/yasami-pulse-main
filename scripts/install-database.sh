#!/bin/bash

# ============================================================================
# Script d'installation de la base de données YASAMI PULSE
# ============================================================================
# Ce script importe le schéma SQL dans Supabase via psql
# ============================================================================

set -e

echo "🚀 Installation de la base de données YASAMI PULSE"
echo "=================================================="

# Vérifier si les variables d'environnement sont définies
if [ -z "$SUPABASE_DB_URL" ]; then
    echo "❌ Erreur: SUPABASE_DB_URL n'est pas défini"
    echo "   Exportez-le avec: export SUPABASE_DB_URL='postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres'"
    exit 1
fi

echo "📡 Connexion à Supabase..."

# Importer le schéma
echo "📄 Import du schéma SQL..."
psql "$SUPABASE_DB_URL" -f supabase/schema.sql

echo "✅ Schéma importé avec succès!"
echo ""
echo "🎉 Installation terminée!"
echo ""
echo "Prochaines étapes:"
echo "1. Générez les types TypeScript: supabase gen types typescript --linked > src/integrations/supabase/types.ts"
echo "2. Lancez le serveur: npm run dev"
