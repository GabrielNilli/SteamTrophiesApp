import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type SteamGame = {
    appid: number;
    name: string;
    playtime_hours: number;
};

type SteamGamesResponse = {
    count: number;
    games: SteamGame[];
};

export default function Games() {
    const [games, setGames] = useState<SteamGame[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadGames() {
            const response = await fetch('/steam/games');
            const data: SteamGamesResponse = await response.json();

            setGames(data.games);
            setIsLoading(false);
        }

        void loadGames();
    }, []);

    if (isLoading) {
        return <div className="p-4 text-white">Caricamento...</div>;
    }

    return (
        <main className="min-h-screen bg-gray-950 p-4 text-white">
            <div className="mx-auto max-w-md">
                <h1 className="mb-4 text-2xl font-bold">La mia libreria</h1>

                <div className="space-y-3">
                    {games.map((game) => (
                        <Link
                            key={game.appid}
                            href={`/app/games/${game.appid}`}
                            className="block rounded-xl bg-gray-900 p-4"
                        >
                            <h2 className="font-semibold">{game.name}</h2>
                            <p className="text-sm text-gray-400">
                                Ore giocate: {game.playtime_hours}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
