// =================================
//  IMPORTS
// =================================
import { router } from '@inertiajs/react';
import type { KeyboardEvent } from 'react';

// =================================
//  TYPES
// =================================
type GameIndexCardProps = {
    appid: number;
    name: string;
    playtime_hours: number;
    img_icon_url: string | null;
};

// =================================
//  COMPONENT
// =================================
export default function GameIndexCard({
    appid,
    name,
    playtime_hours,
    img_icon_url,
}: GameIndexCardProps) {
    // =================================
    //  CONSTS
    // =================================
    const imageUrl = img_icon_url
        ? `https://media.steampowered.com/steamcommunity/public/images/apps/${appid}/${img_icon_url}.jpg`
        : null;

    // =================================
    //  FUNCTIONS
    // =================================
    function handleCardClick() {
        router.visit(`/app/games/${appid}`);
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
            className="cursor-pointer rounded-lg border border-gray-600 bg-gray-900/45 p-3 transition-colors hover:border-[#fbca1f] hover:bg-gray-900"
            onClick={handleCardClick}
            onKeyDown={handleCardKeyDown}
            role="button"
            tabIndex={0}
        >
            <div className="flex min-h-16 items-center gap-3">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        className="h-16 w-16 shrink-0 rounded-md border border-gray-700 object-cover"
                        alt={name}
                    />
                ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md border border-gray-700 bg-gray-800 text-xl font-bold text-gray-500">
                        ?
                    </div>
                )}

                <div className="min-w-0 flex-1">
                    <h2 className="truncate leading-tight font-bold">{name}</h2>
                    <p className="mt-1 text-sm font-semibold text-gray-400">
                        App ID: {appid}
                    </p>
                </div>

                <div className="ml-auto shrink-0 rounded-full bg-gray-200/15 px-3 py-1 text-sm font-bold whitespace-nowrap text-white">
                    {playtime_hours} hours played
                </div>
            </div>
        </article>
    );
}
