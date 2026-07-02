<?php

namespace App\Http\Controllers;

use App\Services\SteamService;
use Throwable;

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
        } catch (Throwable $e) {
            report($e);

            return response()->json([
                'message' => 'Errore durante il recupero dei giochi Steam.',
                'error' => $e->getMessage(),
                'steam_id_in_session' => session('steam_id'),
                'api_key_loaded' => filled(config('services.steam.key')),
            ], 500);
        }
    }
}
