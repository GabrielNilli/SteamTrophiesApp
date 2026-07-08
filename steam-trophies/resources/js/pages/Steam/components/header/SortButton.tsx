// =================================
//            SORT BUTTON
//  -------------------------------
//  Reusable sort button for Steam
//  pages.
// =================================

// =================================
//  IMPORTS
// =================================
import { useState } from 'react';
import SteamButton from '../ui/SteamButton';

// =================================
//  TYPES
// =================================
export type SortOption = {
    label: string;
    value: string;
};

type SortButtonProps = {
    handleSortChange?: (sortOrder: string) => void;
    sortOptions: SortOption[];
};

// =================================
//  COMPONENT
// =================================
export default function SortButton({
    handleSortChange,
    sortOptions,
}: SortButtonProps) {
    // =================================
    //  CONSTS
    // =================================
    const [currentOptionIndex, setCurrentOptionIndex] = useState(0);
    const currentOption = sortOptions[currentOptionIndex] ?? sortOptions[0];

    // =================================
    //  FUNCTIONS
    // =================================
    const handleSortClick = () => {
        if (sortOptions.length < 1) {
            return;
        }

        const nextOptionIndex = (currentOptionIndex + 1) % sortOptions.length;
        setCurrentOptionIndex(nextOptionIndex);

        handleSortChange?.(sortOptions[nextOptionIndex].value);
    };

    // =================================
    //  RENDER
    // =================================
    if (!currentOption) {
        return null;
    }

    return (
        <>
            <p className="whitespace-nowrap text-sm font-bold text-gray-300">
                Sort by
            </p>
            <SteamButton
                variant="darkBlue"
                type="button"
                onClick={handleSortClick}
                className="shrink-0"
            >
                {currentOption.label}
            </SteamButton>
        </>
    );
}
