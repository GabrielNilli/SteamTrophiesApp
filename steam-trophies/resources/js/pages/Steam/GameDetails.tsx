import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type SteamAchievement = {
    api_name: string;
    display_name: string;
    description: string | null;
    achieved: boolean;
};

type SteamAchievementsResponse = {
    appid: number;
    has_achievements: boolean;
    unlocked: number;
    total: number;
    remaining: number;
    percentage: number;
    achievements: SteamAchievement[];
};

type GameDetailsProps = {
    appId: number;
};

export default function GameDetails({ appId }: GameDetailsProps) {
    const [data, setData] = useState<SteamAchievementsResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadAchievements() {
            const response = await fetch(`/steam/games/${appId}/achievements`);
            const json: SteamAchievementsResponse = await response.json();

            setData(json);
            setIsLoading(false);
        }

        void loadAchievements();
    }, [appId]);

    if (isLoading) {
        return <div className="p-4 text-white">Caricamento achievement...</div>;
    }

    if (!data) {
        return <div className="p-4 text-white">Nessun dato disponibile.</div>;
    }

    return (
        <main className="min-h-screen bg-gray-950 p-4 text-white">
            <div className="mx-auto max-w-md">
                <Link
                    href="/app/games/index"
                    className="mb-4 inline-block text-gray-400"
                >
                    ← Torna alla libreria
                </Link>

                <h1 className="mb-2 text-2xl font-bold">Achievement</h1>

                <p className="mb-4 text-gray-400">
                    {data.unlocked} / {data.total} sbloccati — {data.percentage}
                    %
                </p>

                {!data.has_achievements && (
                    <div className="rounded-xl bg-gray-900 p-4 text-gray-300">
                        Questo gioco non ha achievement disponibili su Steam.
                    </div>
                )}

                <div className="space-y-3">
                    {data.achievements.map((achievement) => (
                        <div
                            key={achievement.api_name}
                            className="rounded-xl bg-gray-900 p-4"
                        >
                            <h2 className="font-semibold">
                                {achievement.display_name}
                            </h2>

                            <p className="text-sm text-gray-400">
                                {achievement.description ??
                                    'Descrizione non disponibile'}
                            </p>

                            <p className="mt-2 text-xs text-gray-500">
                                {achievement.achieved
                                    ? 'Sbloccato'
                                    : 'Da sbloccare'}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
