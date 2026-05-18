<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Employees — YASAMI PULSE</title>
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
                <a href="index.php?page=dashboard" class="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg">
                    <i class="fas fa-home mr-3"></i> Dashboard
                </a>
                <a href="index.php?page=track" class="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg">
                    <i class="fas fa-clock mr-3"></i> Track
                </a>
                <a href="index.php?page=brain" class="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg">
                    <i class="fas fa-brain mr-3"></i> Brain
                </a>
                <a href="index.php?page=employees" class="flex items-center px-4 py-3 text-white bg-purple-600 rounded-lg">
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
            <div class="mb-8 flex justify-between items-center">
                <div>
                    <h2 class="text-3xl font-bold text-white mb-2">Employees</h2>
                    <p class="text-gray-400">Gestion des employés</p>
                </div>
                <button class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                    <i class="fas fa-plus mr-2"></i> Ajouter
                </button>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Total</p>
                            <p class="text-3xl font-bold text-white">24</p>
                        </div>
                        <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-users text-white"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Actifs</p>
                            <p class="text-3xl font-bold text-green-400">22</p>
                        </div>
                        <div class="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-user-check text-white"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Inactifs</p>
                            <p class="text-3xl font-bold text-yellow-400">2</p>
                        </div>
                        <div class="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-user-clock text-white"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Départ ce mois</p>
                            <p class="text-3xl font-bold text-red-400">0</p>
                        </div>
                        <div class="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-user-minus text-white"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Employees Table -->
            <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-xl font-bold text-white">Liste des Employés</h3>
                    <div class="flex gap-4">
                        <input type="text" placeholder="Rechercher..." class="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                        <select class="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                            <option value="">Tous les départements</option>
                            <option value="IT">IT</option>
                            <option value="RH">RH</option>
                            <option value="Ventes">Ventes</option>
                        </select>
                    </div>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="text-left text-gray-400 border-b border-slate-700">
                                <th class="pb-4">Nom</th>
                                <th class="pb-4">Email</th>
                                <th class="pb-4">Département</th>
                                <th class="pb-4">Poste</th>
                                <th class="pb-4">Statut</th>
                                <th class="pb-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="text-white">
                            <tr class="border-b border-slate-700">
                                <td class="py-4">Jean Dupont</td>
                                <td class="py-4">jean.dupont@email.com</td>
                                <td class="py-4">IT</td>
                                <td class="py-4">Développeur</td>
                                <td class="py-4"><span class="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-sm">Actif</span></td>
                                <td class="py-4">
                                    <button class="text-blue-400 hover:text-blue-300 mr-2"><i class="fas fa-edit"></i></button>
                                    <button class="text-red-400 hover:text-red-300"><i class="fas fa-trash"></i></button>
                                </td>
                            </tr>
                            <tr class="border-b border-slate-700">
                                <td class="py-4">Marie Martin</td>
                                <td class="py-4">marie.martin@email.com</td>
                                <td class="py-4">RH</td>
                                <td class="py-4">Manager</td>
                                <td class="py-4"><span class="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-sm">Actif</span></td>
                                <td class="py-4">
                                    <button class="text-blue-400 hover:text-blue-300 mr-2"><i class="fas fa-edit"></i></button>
                                    <button class="text-red-400 hover:text-red-300"><i class="fas fa-trash"></i></button>
                                </td>
                            </tr>
                            <tr class="border-b border-slate-700">
                                <td class="py-4">Pierre Bernard</td>
                                <td class="py-4">pierre.bernard@email.com</td>
                                <td class="py-4">Ventes</td>
                                <td class="py-4">Commercial</td>
                                <td class="py-4"><span class="px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded-full text-sm">Inactif</span></td>
                                <td class="py-4">
                                    <button class="text-blue-400 hover:text-blue-300 mr-2"><i class="fas fa-edit"></i></button>
                                    <button class="text-red-400 hover:text-red-300"><i class="fas fa-trash"></i></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
