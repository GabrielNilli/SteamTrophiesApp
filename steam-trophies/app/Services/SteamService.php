<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use RuntimeException;
use Illuminate\Http\Client\Response;

class SteamService
{
    // -------------- Base URL for games APIs --------------
    private string $baseUrl = 'https://api.steampowered.com';

    // -------------- Empty response --------------
    private function isMissingStatsResponse(Response $response): bool
    {
        $body = strtolower($response->body());

        return $response->status() === 400
            || str_contains($body, 'no stats')
            || str_contains($body, 'does not have stats')
            || str_contains($body, 'requested app has no stats');
    }

    // -------------- API to check if ID is valid --------------
    public function getPlayerSummary(string $steamId): ?array
    {
        $response = Http::get($this->baseUrl . '/ISteamUser/GetPlayerSummaries/v0002/', [
            'key' => config('services.steam.key'),
            'steamids' => $steamId,
        ]);

        if ($response->failed()) {
            throw new RuntimeException(
                'Errore Steam GetPlayerSummaries: ' . $response->status() . ' - ' . $response->body()
            );
        }

        $players = $response->json('response.players', []);

        return $players[0] ?? null;
    }

    // -------------- API for owned games --------------
    public function getOwnedGames(): array
    {
        $steamId = session('steam_id');

        if (blank($steamId)) {
            throw new RuntimeException('Steam ID mancante in sessione.');
        }

        $response = Http::get(
            $this->baseUrl . '/IPlayerService/GetOwnedGames/v0001/',
            [
                'key' => config('services.steam.key'),
                'steamid' => $steamId,
                'include_appinfo' => 1,
                'include_played_free_games' => 1,
                'format' => 'json',
            ]
        );

        if ($response->failed()) {
            throw new RuntimeException(
                'Errore Steam getOwnedGames: ' . $response->status() . ' - ' . $response->body()
            );
        }

        return $response->json('response.games', []);
    }

    // -------------- API for all achievements --------------
    public function getPlayerAchievements(int $appId): array
    {
        $response = Http::get(
            $this->baseUrl . '/ISteamUserStats/GetPlayerAchievements/v0001/',
            [
                'key' => config('services.steam.key'),
                'steamid' => session('steam_id'),
                'appid' => $appId,
            ]
        );

        if ($response->failed()) {
            if ($this->isMissingStatsResponse($response)) {
                return [];
            }

            throw new RuntimeException(
                'Errore Steam getPlayerAchievements: ' . $response->status() . ' - ' . $response->body()
            );
        }

        return $response->json('playerstats.achievements', []);
    }

    // -------------- API for user stats by game --------------
    public function getUserStatsForGame(int $appId): array
    {
        $steamId = session('steam_id');

        if (blank($steamId)) {
            throw new RuntimeException('Steam ID mancante in sessione.');
        }

        $response = Http::get(
            $this->baseUrl . '/ISteamUserStats/GetSchemaForGame/v2/',
            [
                'appid' => $appId,
                'key' => config('services.steam.key'),
                'steamid' => session('steam_id'),
                'format' => 'json',
            ]
        );

        if ($response->failed()) {
            if ($this->isMissingStatsResponse($response)) {
                return [];
            }

            throw new RuntimeException(
                'Errore Steam getUserStatsForGame: ' . $response->status() . ' - ' . $response->body()
            );
        }

        return $response->json('playerstats, []');
    }

    // -------------- API for games schema --------------
    // -------------- API for games schema --------------
    public function getGameSchema(int $appId): array
    {
        $response = Http::get(
            $this->baseUrl . '/ISteamUserStats/GetSchemaForGame/v2/',
            [
                'key' => config('services.steam.key'),
                'appid' => $appId,
                'l' => 'italian',
            ]
        );

        if ($response->failed()) {
            if ($this->isMissingStatsResponse($response)) {
                return [
                    'game_name' => null,
                    'achievements' => [],
                ];
            }

            throw new RuntimeException(
                'Errore Steam getGameSchema: ' . $response->status() . ' - ' . $response->body()
            );
        }

        return [
            'game_name' => $response->json('game.gameName'),
            'achievements' => $response->json('game.availableGameStats.achievements', []),
        ];
    }

    // -------------- Find owned game by App ID --------------
    public function getOwnedGameByAppId(int $appId): ?array
    {
        $games = $this->getOwnedGames();

        return collect($games)
            ->firstWhere('appid', $appId);
    }

    // -------------- API for achievements summary --------------
    // -------------- API for achievements summary --------------
    public function getGameAchievementsSummary(int $appId): array
    {
        $ownedGame = $this->getOwnedGameByAppId($appId);

        $schemaData = $this->getGameSchema($appId);

        $gameName = $ownedGame['name']
            ?? $schemaData['game_name']
            ?? 'Unknown game';

        $schemaAchievements = $schemaData['achievements'];

        $playerAchievements = $this->getPlayerAchievements($appId);

        if (empty($schemaAchievements)) {
            return [
                'appid' => $appId,
                'game_name' => $gameName,
                'has_achievements' => false,
                'unlocked' => 0,
                'total' => 0,
                'remaining' => 0,
                'percentage' => 0,
                'achievements' => [],
            ];
        }

        $playerAchievementsByName = collect($playerAchievements)->keyBy('apiname');

        $achievements = collect($schemaAchievements)
            ->map(function (array $achievement) use ($playerAchievementsByName) {
                $apiName = $achievement['name'] ?? '';

                $playerAchievement = $playerAchievementsByName->get($apiName);

                $achieved = (int) data_get($playerAchievement, 'achieved', 0) === 1;
                $unlockTime = (int) data_get($playerAchievement, 'unlocktime', 0);

                return [
                    'api_name' => $apiName,
                    'display_name' => $achievement['displayName'] ?? $apiName,
                    'description' => $achievement['description'] ?? null,
                    'hidden' => (bool) ($achievement['hidden'] ?? false),
                    'icon' => $achievement['icon'] ?? null,
                    'icon_gray' => $achievement['icongray'] ?? null,
                    'achieved' => $achieved,
                    'unlock_time' => $unlockTime,
                ];
            })
            ->values()
            ->all();

        $total = count($achievements);

        $unlocked = collect($achievements)
            ->where('achieved', true)
            ->count();

        $remaining = $total - $unlocked;

        $percentage = $total > 0
            ? round(($unlocked / $total) * 100)
            : 0;

        return [
            'appid' => $appId,
            'game_name' => $gameName,
            'has_achievements' => true,
            'unlocked' => $unlocked,
            'total' => $total,
            'remaining' => $remaining,
            'percentage' => $percentage,
            'achievements' => $achievements,
        ];
    }
}
