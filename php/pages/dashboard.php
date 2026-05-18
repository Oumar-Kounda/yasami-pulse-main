<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard — YASAMI PULSE</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="min-h-screen bg-slate-900">
    <div class="flex">
        <!-- Sidebar -->
        <aside class="w-64 bg-slate-800 min-h-screen p-6">
            <div class="mb-8">
                <h1 class="text-2xl font-bold text-white">YASAMI PULSE</h1>
            </div>
            
            <nav class="space-y-2">
                <a href="index.php?page=dashboard" class="flex items-center px-4 py-3 text-white bg-purple-600 rounded-lg">
                    <i class="fas fa-home mr-3"></i> Dashboard
                </a>
                <a href="index.php?page=track" class="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg">
                    <i class="fas fa-clock mr-3"></i> Track
                </a>
                <a href="index.php?page=brain" class="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg">
                    <i class="fas fa-brain mr-3"></i> Brain
                </a>
                <a href="index.php?page=employees" class="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg">
                    <i class="fas fa-users mr-3"></i> Employees
                </a>
            </nav>

            <div class="absolute bottom-6 left-6">
                <a href="index.php?page=logout" class="flex items-center px-4 py-3 text-red-400 hover:bg-slate-700 rounded-lg">
                    <i class="fas fa-sign-out-alt mr-3"></i> Déconnexion
                </a>
            </div>
        </aside>

        <!-- Main Content -->
        <main class="flex-1 p-8">
            <div class="mb-8">
                <h2 class="text-3xl font-bold text-white mb-2">Dashboard</h2>
                <p class="text-gray-400">Bienvenue sur votre tableau de bord</p>
            </div>

            <!-- Stats Cards -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Employés</p>
                            <p class="text-3xl font-bold text-white">24</p>
                        </div>
                        <div class="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-users text-white"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Présents</p>
                            <p class="text-3xl font-bold text-green-400">18</p>
                        </div>
                        <div class="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-check text-white"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Retards</p>
                            <p class="text-3xl font-bold text-yellow-400">3</p>
                        </div>
                        <div class="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-clock text-white"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Absents</p>
                            <p class="text-3xl font-bold text-red-400">3</p>
                        </div>
                        <div class="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-times text-white"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Recent Activity -->
            <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 class="text-xl font-bold text-white mb-4">Activité Récente</h3>
                <div class="space-y-4">
                    <div class="flex items-center p-4 bg-slate-700/50 rounded-lg">
                        <div class="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center mr-4">
                            <i class="fas fa-check text-white"></i>
                        </div>
                        <div class="flex-1">
                            <p class="text-white font-medium">Jean Dupont a pointé</p>
                            <p class="text-gray-400 text-sm">Il y a 5 minutes</p>
                        </div>
                    </div>
                    <div class="flex items-center p-4 bg-slate-700/50 rounded-lg">
                        <div class="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center mr-4">
                            <i class="fas fa-clock text-white"></i>
                        </div>
                        <div class="flex-1">
                            <p class="text-white font-medium">Marie Martin est en retard</p>
                            <p class="text-gray-400 text-sm">Il y a 10 minutes</p>
                        </div>
                    </div>
                    <div class="flex items-center p-4 bg-slate-700/50 rounded-lg">
                        <div class="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center mr-4">
                            <i class="fas fa-user-plus text-white"></i>
                        </div>
                        <div class="flex-1">
                            <p class="text-white font-medium">Nouvel employé ajouté</p>
                            <p class="text-gray-400 text-sm">Il y a 1 heure</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
