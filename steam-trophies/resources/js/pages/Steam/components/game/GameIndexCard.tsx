// =================================
//  IMPORTS
// =================================
import { router } from '@inertiajs/react';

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
    //  CONST
    // =================================

    // =================================
    //  FETCH FUNCTIONS
    // =================================
    function handleCardClick() {
        router.visit(`/app/games/${appid}`);
    }

    // =================================
    //  RENDER
    // =================================
    return (
        <>
            <div
                className="m-2 flex w-65 cursor-pointer flex-col rounded-md border-2 border-solid"
                onClick={() => {
                    handleCardClick();
                }}
            >
                <img
                    src={`https://media.steampowered.com/steamcommunity/public/images/apps/${appid}/${img_icon_url}.jpg`}
                    className="m-3 h-15 w-15 rounded-md"
                    alt={name}
                />
                <p className="ml-3 truncate">{name}</p>
                <p className="mb-3 ml-3">
                    Hours total played: {playtime_hours}
                </p>
            </div>
        </>
    );
}
