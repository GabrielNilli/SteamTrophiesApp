// =================================
//  IMPORTS
// =================================
import type { KeyboardEvent } from 'react';

// =================================
//  TYPES
// =================================
type SteamAchievement = {
    display_name: string;
    description: string | null;
    icon: string | null;
    icon_gray: string | null;
    achieved: boolean;
    unlock_time: number;
};

type AchievementCardProps = {
    achievement: SteamAchievement;
    gameName: string | null;
};

// =================================
//  COMPONENT
// =================================
export default function AchievementCard({
    achievement,
    gameName,
}: AchievementCardProps) {
    // =================================
    //  CONSTS
    // =================================
    const trophyIcon = achievement.achieved
        ? achievement.icon
        : achievement.icon_gray;

    const date = achievement.achieved
        ? new Date(achievement.unlock_time * 1000).toLocaleString('it-IT')
        : 'Not unlocked yet';
    const statusLabel = achievement.achieved ? 'Unlocked' : 'Locked';
    const statusDetail = achievement.achieved
        ? `Unlocked: ${date}`
        : 'Locked';

    // =================================
    //  FUNCTIONS
    // =================================
    function handleCardClick() {
        const query = `${gameName} ${achievement.display_name} achievement guide`;
        const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

        window.open(url, '_blank');
    }

    function handleCardKeyDown(event: KeyboardEvent<HTMLElement>) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleCardClick();
        }
    }

    // =================================
    //  RENDER
    // =================================
    return (
        <article
            className="mb-3 cursor-pointer rounded-lg border border-gray-600 bg-gray-900/45 p-3 transition-colors hover:border-[#fbca1f] hover:bg-gray-900"
            onClick={handleCardClick}
            onKeyDown={handleCardKeyDown}
            role="button"
            tabIndex={0}
        >
            <div className="flex gap-3">
                <img
                    src={trophyIcon ?? undefined}
                    alt={achievement.display_name}
                    className="h-20 w-20 shrink-0 rounded-md border border-gray-700 object-cover"
                />

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                        <h2 className="font-bold leading-tight">
                            {achievement.display_name}
                        </h2>
                        <span
                            className={`rounded-full px-2 py-1 text-xs font-bold ${
                                achievement.achieved
                                    ? 'bg-emerald-500/20 text-emerald-300'
                                    : 'bg-gray-700 text-gray-300'
                            }`}
                        >
                            {statusLabel}
                        </span>
                    </div>

                    {achievement.description && (
                        <p className="mt-1 text-sm leading-snug text-gray-200">
                            {achievement.description}
                        </p>
                    )}

                    <p className="mt-2 text-xs font-semibold text-gray-400">
                        {statusDetail}
                    </p>
                </div>
            </div>
        </article>
    );
}
