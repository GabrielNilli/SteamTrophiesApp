<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class SteamPageController extends Controller
{
    public function home()
    {
        return Inertia::render('Steam/Home');
    }

    public function storeSteamId(Request $request)
    {
        $validated = $request->validate([
            'steam_id' => ['required', 'string', 'min:10', 'max:30'],
        ]);

        session([
            'steam_id' => $validated['steam_id'],
        ]);

        return redirect()->route('app.games.index');
    }

    public function index()
    {
        if (! session()->has('steam_id')) {
            return redirect()->route('app.games.home');
        }

        return Inertia::render('Steam/Games');
    }

    public function gameDetails(int $appId)
    {
        if (! session()->has('steam_id')) {
            return redirect()->route('app.games.home');
        }

        return Inertia::render('Steam/GameDetails', [
            'appId' => $appId,
        ]);
    }
}
