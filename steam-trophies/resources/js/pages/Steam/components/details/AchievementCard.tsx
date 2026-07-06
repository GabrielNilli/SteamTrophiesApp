// =================================
//  IMPORTS
// =================================
import { useState } from 'react';

// =================================
//  TYPES
// =================================

// =================================
//  COMPONENT
// =================================
export default function AchievementCard({ achievement }) {
    // =================================
    //  CONSTS
    // =================================
    const trophyIcon = achievement.achieved
        ? achievement.icon
        : achievement.icon_gray;

    const date = achievement.achieved
        ? new Date(achievement.unlock_time * 1000).toLocaleString('it-IT')
        : 'Not unlocked yet';

    const [isRevealed, setIsRevealed] = useState(false);
    const isLocked = achievement.hidden && !achievement.unlocked && isRevealed;

    // =================================
    //  FETCH FUNCTIONS
    // =================================
    function handleCardClick() {
        // router.visit(`/app/games/${appid}`);
    }

    // =================================
    //  RENDER
    // =================================
    return (
        <>
            {/* TODO: finire se è nascosto */}

            {!achievement.hidden && (
                <div className="m-2 cursor-pointer flex-row rounded-md border-2 border-solid">
                    <div className="flex flex-col">
                        <img
                            src={trophyIcon}
                            alt={achievement.display_name}
                            className="h-20 w-20"
                        />
                        <h1>{achievement.display_name}</h1>
                        <p>{achievement.description}</p>
                        <p>Unlocked in: {date}</p>
                    </div>
                </div>
            )}
        </>
    );
}
