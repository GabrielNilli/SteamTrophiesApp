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
import type { SortOption } from './components/header/SortButton';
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

type AchievementStatusFilter = 'all' | 'unlocked' | 'locked';

// =================================
//  CONSTS
// =================================
const achievementSortOptions: SortOption[] = [
    { label: 'Default', value: 'default' },
    { label: 'Name', value: 'display_name' },
    { label: 'Locked', value: 'locked' },
    { label: 'Unlocked', value: 'unlocked' },
    { label: 'Date', value: 'unlock_time' },
];

const achievementStatusFilterOptions: {
    label: string;
    value: AchievementStatusFilter;
}[] = [
    { label: 'All', value: 'all' },
    { label: 'Unlocked', value: 'unlocked' },
    { label: 'Locked', value: 'locked' },
];

// =================================
//  COMPONENT
// =================================
export default function GameDetails({ appId }: GameDetailsProps) {
    // =================================
    //  STATES
    // =================================
    // -------------- Achievements Data --------------
    const [data, setData] = useState<SteamAchievementsResponse | null>(null);
    const [sortOrder, setSortOrder] = useState('default');
    const [searchFilter, setSearchFilter] = useState<string>('');
    const [achievementStatusFilter, setAchievementStatusFilter] =
        useState<AchievementStatusFilter>('all');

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
                // console.log('Achievement ricevuti:', json);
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
    //  CONSTS
    // =================================
    const normalizedSearchFilter = searchFilter.toLowerCase();
    const currentAchievementStatusFilterIndex =
        achievementStatusFilterOptions.findIndex(
            (option) => option.value === achievementStatusFilter,
        );
    const currentAchievementStatusFilter = achievementStatusFilterOptions.find(
        (option) => option.value === achievementStatusFilter,
    ) ?? { label: 'All', value: 'all' };

    const filteredAchievements = (data?.achievements ?? []).filter(
        (achievement) => {
            if (
                achievementStatusFilter === 'unlocked' &&
                !achievement.achieved
            ) {
                return false;
            }

            if (achievementStatusFilter === 'locked' && achievement.achieved) {
                return false;
            }

            const achievementText = [
                achievement.api_name,
                achievement.display_name,
                achievement.description ?? '',
            ]
                .join(' ')
                .toLowerCase();

            return achievementText.includes(normalizedSearchFilter);
        },
    );

    const sortedAchievements = [...filteredAchievements].sort(
        (firstAchievement, secondAchievement) => {
            if (sortOrder === 'display_name') {
                return firstAchievement.display_name.localeCompare(
                    secondAchievement.display_name,
                );
            }

            if (sortOrder === 'unlocked') {
                return (
                    Number(secondAchievement.achieved) -
                    Number(firstAchievement.achieved)
                );
            }

            if (sortOrder === 'locked') {
                return (
                    Number(firstAchievement.achieved) -
                    Number(secondAchievement.achieved)
                );
            }

            if (sortOrder === 'unlock_time') {
                return (
                    secondAchievement.unlock_time - firstAchievement.unlock_time
                );
            }

            return 0;
        },
    );

    // =================================
    //  FUNCTIONS
    // =================================
    function handleAchievementStatusFilterClick() {
        const currentOptionIndex =
            currentAchievementStatusFilterIndex >= 0
                ? currentAchievementStatusFilterIndex
                : 0;
        const nextOptionIndex =
            (currentOptionIndex + 1) % achievementStatusFilterOptions.length;
        const nextOption =
            achievementStatusFilterOptions[nextOptionIndex] ??
            ({ label: 'All', value: 'all' } as const);

        setAchievementStatusFilter(nextOption.value);
    }

    // =================================
    //  RENDER
    // =================================
    return (
        <main className="min-h-screen bg-gray-950 px-4 pt-[136px] pb-6 text-white">
            <Header
                setSortOrder={setSortOrder}
                setSearchFilter={setSearchFilter}
                searchPlaceholder="Search achievement..."
                sortOptions={achievementSortOptions}
            >
                {data?.has_achievements && (
                    <div className="flex shrink-0 items-center gap-2">
                        <p className="text-sm font-bold whitespace-nowrap text-gray-300">
                            Show
                        </p>
                        <SteamButton
                            variant="filter"
                            type="button"
                            onClick={handleAchievementStatusFilterClick}
                        >
                            {currentAchievementStatusFilter.label}
                        </SteamButton>
                    </div>
                )}
            </Header>

            <div className="fixed bottom-4 left-4 z-50 rounded-full p-3">
                <SteamButton
                    variant="secondary"
                    type="button"
                    onClick={() => router.visit('/app/games/index')}
                >
                    Go back
                </SteamButton>
            </div>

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
                    <div className="flex flex-wrap items-baseline gap-3">
                        <h1 className="text-2xl font-bold">Achievements</h1>
                        <p className="text-xl font-bold text-gray-300">
                            {data.game_name ?? 'Game details'}
                        </p>
                    </div>

                    <p className="mt-2 text-gray-400">
                        {data.unlocked} / {data.total} unlocked —{' '}
                        {data.percentage}%
                    </p>

                    {sortedAchievements.length > 0 ? (
                        sortedAchievements.map((achievement) => {
                            return (
                                <AchievementCard
                                    key={achievement.api_name}
                                    achievement={achievement}
                                    gameName={data.game_name}
                                />
                            );
                        })
                    ) : (
                        <p className="mt-4 text-gray-400">
                            No achievements match your search.
                        </p>
                    )}
                    <ScrollToTopButton />
                </>
            )}
        </main>
    );
}
