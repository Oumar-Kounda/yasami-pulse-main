# ============================================================================
# Script d'installation de la base de données YASAMI PULSE (PowerShell)
# ============================================================================
# Ce script importe le schéma SQL dans Supabase via psql
# ============================================================================

Write-Host "🚀 Installation de la base de données YASAMI PULSE" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Yellow

# Vérifier si les variables d'environnement sont définies
$supabaseDbUrl = $env:SUPABASE_DB_URL

if ([string]::IsNullOrEmpty($supabaseDbUrl)) {
    Write-Host "❌ Erreur: SUPABASE_DB_URL n'est pas défini" -ForegroundColor Red
    Write-Host "   Définissez-le avec:" -ForegroundColor Yellow
    Write-Host "   `$env:SUPABASE_DB_URL='postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres'" -ForegroundColor Cyan
    exit 1
}

Write-Host "📡 Connexion à Supabase..." -ForegroundColor Cyan

# Vérifier si psql est installé
try {
    $null = psql --version
} catch {
    Write-Host "❌ Erreur: psql n'est pas installé ou n'est pas dans le PATH" -ForegroundColor Red
    Write-Host "   Installez PostgreSQL depuis: https://www.postgresql.org/download/" -ForegroundColor Yellow
    exit 1
}

# Importer le schéma
Write-Host "📄 Import du schéma SQL..." -ForegroundColor Cyan
$scriptPath = Join-Path $PSScriptRoot "..\supabase\schema.sql"

if (-not (Test-Path $scriptPath)) {
    Write-Host "❌ Erreur: Le fichier schema.sql n'existe pas à $scriptPath" -ForegroundColor Red
    exit 1
}

psql $supabaseDbUrl -f $scriptPath

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Schéma importé avec succès!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🎉 Installation terminée!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Prochaines étapes:" -ForegroundColor Yellow
    Write-Host "1. Générez les types TypeScript: supabase gen types typescript --linked > src\integrations\supabase\types.ts" -ForegroundColor Cyan
    Write-Host "2. Lancez le serveur: npm run dev" -ForegroundColor Cyan
} else {
    Write-Host "❌ Erreur lors de l'import du schéma" -ForegroundColor Red
    exit 1
}
