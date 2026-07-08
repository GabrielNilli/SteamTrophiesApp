// =================================
//           GAME DETAILS PAGE
//  -------------------------------
//  Page to fetch and receive game
//  achievements details.
// =================================

// =================================
//  IMPORTS
// =================================
import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import AchievementCard from './components/details/AchievementCard';
import Header from './components/header/Header';
import ScrollToTopButton from './components/ui/ScrollToTopButton';
import SteamButton from './components/ui/SteamButton';

// =================================
//  TYPES
// =================================
type SteamAchievement = {
    api_name: string;
    display_name: string;
    description: string | null;
    hidden: boolean;
    icon: string | null;
    icon_gray: string | null;
    achieved: boolean;
    unlock_time: number;
};

type SteamAchievementsResponse = {
    appid: number;
    game_name: string | null;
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

// =================================
//  COMPONENT
// =================================
export default function GameDetails({ appId }: GameDetailsProps) {
    // =================================
    //  STATES
    // =================================
    // -------------- Achievements Data --------------
    const [data, setData] = useState<SteamAchievementsResponse | null>(null);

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
        async function fetchAchievements() {
            try {
                // -------------- Fetch achievements from Laravel route --------------
                const response = await fetch(
                    `/steam/games/${appId}/achievements`,
                );

                // -------------- Failed response --------------
                if (!response.ok) {
                    throw new Error(
                        'Errore durante il caricamento degli achievement.',
                    );
                }

                // -------------- JSON response --------------
                const json: SteamAchievementsResponse = await response.json();

                // -------------- Save data in state --------------
                setData(json);

                // -------------- Debug --------------
                console.log('Achievement ricevuti:', json);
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

        void fetchAchievements();
    }, [appId]);

    // =================================
    //  RENDER
    // =================================
    return (
        <main className="min-h-screen bg-gray-950 px-4 pt-[136px] pb-6 text-white">
            <Header>
                <SteamButton
                    type="button"
                    onClick={() => router.visit('/app/games/index')}
                >
                    Go back
                </SteamButton>

                <h1 className="ml-4 text-xl font-bold">
                    {data?.game_name ?? 'Game details'}
                </h1>
            </Header>

            {/* -------------- Loading -------------- */}
            {isLoading && <p>Caricamento achievement...</p>}

            {/* -------------- Error -------------- */}
            {errorMessage && <p className="text-red-400">{errorMessage}</p>}

            {/* -------------- No data -------------- */}
            {!isLoading && !errorMessage && !data && (
                <p>Nessun dato disponibile.</p>
            )}

            {/* -------------- No achievements -------------- */}
            {!isLoading && !errorMessage && data && !data.has_achievements && (
                <p>This game has no available achievements on Steam.</p>
            )}

            {/* -------------- Achievement Summary -------------- */}
            {!isLoading && !errorMessage && data && data.has_achievements && (
                <>
                    <h1 className="text-2xl font-bold">Achievements</h1>

                    <p className="mt-2 text-gray-400">
                        {data.unlocked} / {data.total} unlocked —{' '}
                        {data.percentage}%
                    </p>

                    {data.achievements.map((achievement) => {
                        return (
                            <AchievementCard
                                key={achievement.api_name}
                                achievement={achievement}
                                gameName={data.game_name}
                            />
                        );
                    })}
                    <ScrollToTopButton />
                </>
            )}
        </main>
    );
}
