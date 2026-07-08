// =================================
//            SEARCH BAR
//  -------------------------------
//  Reusable search bar for Steam
//  pages.
// =================================

// =================================
//  IMPORTS
// =================================
import type { ChangeEvent } from 'react';

// =================================
//  TYPES
// =================================
type GameSearchBarProps = {
    handleSearchChange?: (searchFilter: string) => void;
};

// =================================
//  COMPONENT
// =================================
export default function GameSearchBar({
    handleSearchChange,
}: GameSearchBarProps) {
    // =================================
    //  FUNCTIONS
    // =================================
    function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
        handleSearchChange?.(event.target.value);
    }

    // =================================
    //  RENDER
    // =================================
    return (
        <>
            <input
                type="text"
                placeholder="Search game..."
                onChange={handleInputChange}
                className="rounded-md border-2 border-black bg-gray-950 px-4 py-2 text-white"
            />
        </>
    );
}
