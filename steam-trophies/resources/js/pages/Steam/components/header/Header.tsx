// =================================
//              HEADER
//  -------------------------------
//  Reusable header for Steam pages.
// =================================

// =================================
//  IMPORTS
// =================================
import type { ReactNode } from 'react';
import SearchBar from './SearchBar';
import SortButton, { type SortOption } from './SortButton';

// =================================
//  TYPES
// =================================
type HeaderProps = {
    setSortOrder?: (sortOrder: string) => void;
    setSearchFilter?: (searchFilter: string) => void;
    searchPlaceholder?: string;
    sortOptions?: SortOption[];
    children?: ReactNode;
};

// =================================
//  COMPONENT
// =================================
export default function Header({
    setSortOrder,
    setSearchFilter,
    searchPlaceholder,
    sortOptions,
    children,
}: HeaderProps) {
    // =================================
    //  CONSTS
    // =================================
    const hasSortControls = Boolean(
        setSortOrder && sortOptions && sortOptions.length > 0,
    );
    const hasControls = Boolean(children || hasSortControls);

    // =================================
    //  RENDER
    // =================================
    return (
        <header className="fixed top-0 left-0 z-50 min-h-[120px] w-full bg-[#1a254a] px-4 py-3 shadow-lg">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center">
                {setSearchFilter && (
                    <div className="w-full sm:max-w-md sm:flex-1">
                        <SearchBar
                            handleSearchChange={setSearchFilter}
                            placeholder={searchPlaceholder}
                        />
                    </div>
                )}

                {hasControls && (
                    <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
                        {children}
                        {hasSortControls && sortOptions && setSortOrder && (
                            <div className="ml-auto flex shrink-0 items-center gap-2">
                                <SortButton
                                    handleSortChange={setSortOrder}
                                    sortOptions={sortOptions}
                                />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </header>
    );
}
