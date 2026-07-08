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
import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import GameIndexCard from './components/game/GameIndexCard';
import GameIndexEmptyState from './components/game/GameIndexEmptyState';
import GameIndexLoadingState from './components/game/GameIndexLoadingState';
import Header from './components/header/Header';
import type { SortOption } from './components/header/SortButton';
import ScrollToTopButton from './components/ui/ScrollToTopButton';
import SteamButton from './components/ui/SteamButton';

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
//  CONSTS
// =================================
const gameSortOptions: SortOption[] = [
    { label: 'App ID', value: 'appid' },
    { label: 'Name', value: 'name' },
    { label: 'Playtime', value: 'playtime_hours' },
];

// =================================
//  COMPONENT
// =================================
export default function Games() {
    // =================================
    //  STATES
    // =================================
    // -------------- Games --------------
    const [games, setGames] = useState<SteamGame[]>([]);
    const [sortOrder, setSortOrder] = useState('appid');
    const [searchFilter, setSearchFilter] = useState<string>('');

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
                // console.log('Giochi ricevuti:', data.games);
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
    //  CONSTS
    // =================================
    const filteredGames = [...games].filter((game) =>
        game.name.toLowerCase().includes(searchFilter.toLowerCase()),
    );

    const sortedGames = filteredGames.sort((firstGame, secondGame) => {
        if (sortOrder === 'name') {
            return firstGame.name.localeCompare(secondGame.name);
        }

        if (sortOrder === 'playtime_hours') {
            return secondGame.playtime_hours - firstGame.playtime_hours;
        }

        return firstGame.appid - secondGame.appid;
    });

    // =================================
    //  RENDER
    // =================================
    return (
        <main className="min-h-screen bg-gray-950 px-4 py-6 text-white">
            {/* -------------- Loading -------------- */}
            {isLoading && <GameIndexLoadingState />}

            {/* -------------- Empty State -------------- */}
            {!isLoading && !errorMessage && games.length < 1 && (
                <>
                    <Header />
                    <GameIndexEmptyState />
                </>
            )}

            {/* -------------- Games Cards -------------- */}
            {!isLoading && !errorMessage && games.length > 0 && (
                <main className="min-h-screen w-full bg-gray-950 pt-[136px] text-white">
                    <Header
                        setSortOrder={setSortOrder}
                        setSearchFilter={setSearchFilter}
                        searchPlaceholder="Search game..."
                        sortOptions={gameSortOptions}
                    />

                    <section className="mx-auto w-full max-w-6xl">
                        <div className="mb-4 flex flex-wrap items-baseline gap-3">
                            <h1 className="text-2xl font-bold">Games</h1>
                            <p className="text-sm font-semibold text-gray-400">
                                {sortedGames.length} / {games.length} shown
                            </p>
                        </div>

                        {sortedGames.length > 0 ? (
                            <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
                                {sortedGames.map(
                                    ({
                                        appid,
                                        name,
                                        playtime_hours,
                                        img_icon_url,
                                    }) => (
                                        <GameIndexCard
                                            key={appid}
                                            appid={appid}
                                            name={name}
                                            playtime_hours={playtime_hours}
                                            img_icon_url={img_icon_url}
                                        />
                                    ),
                                )}
                            </div>
                        ) : (
                            <p className="rounded-lg border border-gray-700 bg-gray-900/45 p-4 text-gray-400">
                                No games match your search.
                            </p>
                        )}
                    </section>
                    <div className="fixed bottom-4 left-4 z-50 rounded-full p-3">
                        <SteamButton
                            variant="secondary"
                            type="button"
                            onClick={() => router.visit('/app/games/home')}
                        >
                            Go home
                        </SteamButton>
                    </div>
                    <ScrollToTopButton />
                </main>
            )}

            {/* -------------- Error -------------- */}
            {errorMessage && <p>{errorMessage}</p>}
        </main>
    );
}
