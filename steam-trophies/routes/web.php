<?php

use App\Http\Controllers\SteamAchievementController;
use App\Http\Controllers\SteamGameController;
use App\Http\Controllers\SteamPageController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/app/games/home')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__ . '/settings.php';

// =================================
//  STEAM API
// =================================
Route::prefix('steam')->group(function () {
    // -------------- Games --------------
    Route::get('/games', [SteamGameController::class, 'index']);

    // -------------- Achievements --------------
    Route::get('/games/{appId}/achievements', [SteamAchievementController::class, 'index']);

    // -------------- Single Game Stats --------------
    Route::get('/games/{appId}/stats', [SteamAchievementController::class, 'stats']);

    // -------------- Debug --------------
    Route::get('/games/{appId}/achievements/schema', [SteamAchievementController::class, 'schema']);
});

// =================================
//  APP PAGES
// =================================
Route::prefix('app')->group(function () {
    // -------------- Home Page --------------
    Route::get('/games/home', [SteamPageController::class, 'home'])
        ->name('app.games.home');

    // -------------- Save Steam ID --------------
    Route::post('/games/steam-id', [SteamPageController::class, 'storeSteamId'])
        ->name('app.games.storeSteamId');

    // -------------- Game List Page --------------
    Route::get('/games/index', [SteamPageController::class, 'index'])
        ->name('app.games.index');

    // -------------- Game Details Page --------------
    Route::get('/games/{appId}', [SteamPageController::class, 'gameDetails'])
        ->name('app.games.details');
});
