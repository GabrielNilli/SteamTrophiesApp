<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Services\SteamService;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class SteamGameController extends Controller
{
    public function index(SteamService $steamService)
    {
        if (! session()->has('steam_id')) {
            return response()->json([
                'message' => 'Steam ID non presente in sessione.',
            ], 401);
        }

        try {
            $games = $steamService->getOwnedGames();

            $formattedGames = collect($games)
                ->map(function (array $game) {
                    return [
                        'appid' => $game['appid'],
                        'name' => $game['name'] ?? 'Nome non disponibile',
                        'playtime_forever' => $game['playtime_forever'] ?? 0,
                        'playtime_hours' => round(($game['playtime_forever'] ?? 0) / 60),
                        'img_icon_url' => $game['img_icon_url'] ?? null,
                    ];
                })
                ->values()
                ->all();

            return response()->json([
                'count' => count($formattedGames),
                'games' => $formattedGames,
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Errore durante il recupero dei giochi Steam.',
                'error' => $th->getMessage(),
            ], 500);
        }
    }
}
