// =================================
//           STEAM GAMES PAGE
//  -------------------------------
//  Page to fetch and receive the
//  Steam games library.
//  One card for game.
// =================================

// =================================
//  IMPORTS
// =================================
import { useEffect, useState } from 'react';
import GameIndexCard from './components/game/GameIndexCard';
import GameIndexEmptyState from './components/game/GameIndexEmptyState';
import GameIndexLoadingState from './components/game/GameIndexLoadingState';

// =================================
//  TYPES
// =================================
type SteamGame = {
    appid: number;
    name: string;
    playtime_forever: number;
    playtime_hours: number;
    img_icon_url: string | null;
};

type SteamGamesResponse = {
    count: number;
    games: SteamGame[];
};

// =================================
//  COMPONENT
// =================================
export default function Games() {
    // =================================
    //  STATES
    // =================================
    // -------------- Games --------------
    const [games, setGames] = useState<SteamGame[]>([]);

    // -------------- Loading --------------
    const [isLoading, setIsLoading] = useState(true);

    // -------------- Error --------------
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    // =================================
    //  EFFECTS
    // =================================
    useEffect(() => {
        // =================================
        //  FETCH FUNCTIONS
        // =================================
        async function fetchGames() {
            try {
                // -------------- Fetch games from Laravel route --------------
                const response = await fetch('/steam/games');

                // -------------- Failed response --------------
                if (!response.ok) {
                    throw new Error(
                        'Errore durante il caricamento dei giochi.',
                    );
                }

                // -------------- JSON response --------------
                const data: SteamGamesResponse = await response.json();

                // -------------- Save games in state --------------
                setGames(data.games);

                // -------------- Debug --------------
                console.log('Giochi ricevuti:', data.games);
            } catch (error) {
                // -------------- Console error --------------
                console.error(error);

                // -------------- Set error message --------------
                setErrorMessage(
                    error instanceof Error
                        ? error.message
                        : 'Errore sconosciuto.',
                );
            } finally {
                // -------------- Stop loading --------------
                setIsLoading(false);
            }
        }

        void fetchGames();
    }, []);

    // =================================
    //  RENDER
    // =================================
    return (
        <main className="min-h-screen bg-gray-950 px-4 py-6 text-white">
            {/* Da qui costruisci tu la UI */}

            {/* -------------- Loading -------------- */}
            {isLoading && <GameIndexLoadingState />}

            {/* -------------- Empty State -------------- */}
            {!isLoading && !errorMessage && games.length < 1 && (
                <GameIndexEmptyState />
            )}

            {/* -------------- Games Cards -------------- */}
            {!isLoading &&
                !errorMessage &&
                games.length > 0 &&
                games.map(({ appid, name, playtime_hours, img_icon_url }) => {
                    return (
                        <GameIndexCard
                            key={appid}
                            appid={appid}
                            name={name}
                            playtime_hours={playtime_hours}
                            img_icon_url={img_icon_url}
                        />
                    );
                })}

            {/* -------------- Error -------------- */}
            {errorMessage && <p>{errorMessage}</p>}
        </main>
    );
}
