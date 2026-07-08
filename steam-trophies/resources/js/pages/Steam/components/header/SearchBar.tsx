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
type SearchBarProps = {
    handleSearchChange?: (searchFilter: string) => void;
    placeholder?: string;
};

// =================================
//  COMPONENT
// =================================
export default function SearchBar({
    handleSearchChange,
    placeholder = 'Search...',
}: SearchBarProps) {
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
                placeholder={placeholder}
                onChange={handleInputChange}
                className="w-full rounded-md border-2 border-black bg-gray-950 px-4 py-2 text-white placeholder:text-gray-500 focus:border-[#fbca1f] focus:outline-none"
            />
        </>
    );
}
