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
export default function AchievementCard({ achievement, gameName }) {
    // =================================
    //  CONSTS
    // =================================
    const trophyIcon = achievement.achieved
        ? achievement.icon
        : achievement.icon_gray;

    const date = achievement.achieved
        ? new Date(achievement.unlock_time * 1000).toLocaleString('it-IT')
        : 'Not unlocked yet';

    // =================================
    //  FETCH FUNCTIONS
    // =================================
    function handleCardClick() {
        const query = `${gameName} ${achievement.display_name} achievement guide`;
        const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

        window.open(url, '_blank');
    }

    // =================================
    //  RENDER
    // =================================
    return (
        <>
            <div className="m-2 cursor-pointer flex-row rounded-md border-2 border-solid">
                <div
                    className="flex flex-col"
                    onClick={() => {
                        handleCardClick();
                    }}
                >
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
        </>
    );
}
