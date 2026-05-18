<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Brain — YASAMI PULSE</title>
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
                <a href="index.php?page=brain" class="flex items-center px-4 py-3 text-white bg-purple-600 rounded-lg">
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
                <h2 class="text-3xl font-bold text-white mb-2">Brain - IVE</h2>
                <p class="text-gray-400">Intelligence Value Evaluation</p>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Score Moyen</p>
                            <p class="text-3xl font-bold text-purple-400">78%</p>
                        </div>
                        <div class="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-chart-pie text-white"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Productivité</p>
                            <p class="text-3xl font-bold text-green-400">82%</p>
                        </div>
                        <div class="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-tasks text-white"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Qualité</p>
                            <p class="text-3xl font-bold text-blue-400">75%</p>
                        </div>
                        <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-star text-white"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm">Collaboration</p>
                            <p class="text-3xl font-bold text-yellow-400">70%</p>
                        </div>
                        <div class="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-users text-white"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- IVE Scores Table -->
            <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 class="text-xl font-bold text-white mb-6">Scores IVE par Employé</h3>

                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="text-left text-gray-400 border-b border-slate-700">
                                <th class="pb-4">Employé</th>
                                <th class="pb-4">Productivité</th>
                                <th class="pb-4">Qualité</th>
                                <th class="pb-4">Collaboration</th>
                                <th class="pb-4">Innovation</th>
                                <th class="pb-4">Total</th>
                            </tr>
                        </thead>
                        <tbody class="text-white">
                            <tr class="border-b border-slate-700">
                                <td class="py-4">Jean Dupont</td>
                                <td class="py-4">85%</td>
                                <td class="py-4">80%</td>
                                <td class="py-4">75%</td>
                                <td class="py-4">70%</td>
                                <td class="py-4"><span class="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-sm">78%</span></td>
                            </tr>
                            <tr class="border-b border-slate-700">
                                <td class="py-4">Marie Martin</td>
                                <td class="py-4">90%</td>
                                <td class="py-4">85%</td>
                                <td class="py-4">80%</td>
                                <td class="py-4">75%</td>
                                <td class="py-4"><span class="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-sm">83%</span></td>
                            </tr>
                            <tr class="border-b border-slate-700">
                                <td class="py-4">Pierre Bernard</td>
                                <td class="py-4">70%</td>
                                <td class="py-4">65%</td>
                                <td class="py-4">60%</td>
                                <td class="py-4">55%</td>
                                <td class="py-4"><span class="px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded-full text-sm">63%</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
