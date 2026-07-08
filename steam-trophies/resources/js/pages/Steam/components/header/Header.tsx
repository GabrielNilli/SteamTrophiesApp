// =================================
//              HEADER
//  -------------------------------
//  Reusable header for Steam pages.
// =================================

// =================================
//  IMPORTS
// =================================
import type { ReactNode } from 'react';
import GameSearchBar from './GameSearchBar';
import GameSortButton from './GameSortButton';

// =================================
//  TYPES
// =================================
type HeaderProps = {
    setGamesOrder?: (gamesOrder: string) => void;
    setSearchFilter?: (searchFilter: string) => void;
    children?: ReactNode;
};

// =================================
//  COMPONENT
// =================================
export default function Header({
    setGamesOrder,
    setSearchFilter,
    children,
}: HeaderProps) {
    // =================================
    //  RENDER
    // =================================
    return (
        <header className="fixed top-0 left-0 z-50 flex h-[120px] w-full items-center bg-[#1a254a] px-4">
            {children}
            {setGamesOrder && (
                <>
                    {setSearchFilter && (
                        <GameSearchBar handleSearchChange={setSearchFilter} />
                    )}
                    <div className="ml-auto flex items-center gap-2">
                        <GameSortButton handleSortChange={setGamesOrder} />
                    </div>
                </>
            )}
        </header>
    );
}
