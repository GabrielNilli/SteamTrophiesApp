<?php

namespace App\Http\Controllers;

use App\Services\SteamService;
use Illuminate\Http\Request;

class SteamAchievementController extends Controller
{
    public function index(int $appId, SteamService $steamService)
    {
        if (! session()->has('steam_id')) {
            return response()->json([
                'message' => 'Steam ID non presente in sessione.',
            ], 401);
        }

        try {
            $summary = $steamService->getGameAchievementsSummary($appId);

            return response()->json($summary);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Errore durante il recupero degli achievement Steam.',
                'appid' => $appId,
                'error' => $th->getMessage(),
            ], 500);
        }
    }

    public function schema(int $appId, SteamService $steamService)
    {
        try {
            $achievements = $steamService->getGameSchema($appId);

            return response()->json([
                'appid' => $appId,
                'total' => count($achievements),
                'achievements' => $achievements,
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Errore durante il recupero dello schema achievement.',
                'appid' => $appId,
                'error' => $th->getMessage(),
            ], 500);
        }
    }

    public function stats(int $appId, SteamService $steamService)
    {
        if (! session()->has('steam_id')) {
            return response()->json([
                'message' => 'Steam ID non presente in sessione.',
            ], 401);
        }

        try {
            $stats = $steamService->getUserStatsForGame($appId);

            return response()->json([
                'appid' => $appId,
                'has_stats' => !empty($stats),
                'stats' => $stats,
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Errore durante il recupero delle statistiche.',
                'appid' => $appId,
                'error' => $th->getMessage(),
            ], 500);
        }
    }
}
