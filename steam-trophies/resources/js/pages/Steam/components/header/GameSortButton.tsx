// =================================
//          GAME SORT BUTTON
//  -------------------------------
//  Reusable sort button for Steam
//  games.
// =================================

// =================================
//  IMPORTS
// =================================
import { useState } from 'react';
import SteamButton from '../ui/SteamButton';

// =================================
//  TYPES
// =================================
type GameSortButtonProps = {
    handleSortChange?: (gamesOrder: string) => void;
};

type SortOption = {
    label: string;
    value: string;
};

// =================================
//  COMPONENT
// =================================
export default function GameSortButton({
    handleSortChange,
}: GameSortButtonProps) {
    // =================================
    //  CONSTS
    // =================================
    const sortOptions: SortOption[] = [
        { label: 'ID', value: 'appid' },
        { label: 'Name', value: 'name' },
        { label: 'Hours', value: 'playtime_hours' },
    ];
    const [currentOptionIndex, setCurrentOptionIndex] = useState(0);

    // =================================
    //  FUNCTIONS
    // =================================
    const handleSortClick = () => {
        const nextOptionIndex = (currentOptionIndex + 1) % sortOptions.length;
        setCurrentOptionIndex(nextOptionIndex);

        if (handleSortChange) {
            handleSortChange(sortOptions[nextOptionIndex].value);
        }
    };

    // =================================
    //  RENDER
    // =================================
    return (
        <>
            <p>Sort by: </p>
            <SteamButton
                variant="darkBlue"
                type="button"
                onClick={handleSortClick}
            >
                {sortOptions[currentOptionIndex].label}
            </SteamButton>
        </>
    );
}
