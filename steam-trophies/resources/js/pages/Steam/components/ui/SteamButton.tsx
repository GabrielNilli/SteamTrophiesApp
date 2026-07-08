// =================================
//           STEAM BUTTON
//  -------------------------------
//  Reusable button for Steam pages.
// =================================

// =================================
//  IMPORTS
// =================================
import type { ButtonHTMLAttributes, ReactNode } from 'react';

// =================================
//  TYPES
// =================================
type SteamButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
    variant?: 'yellow' | 'blue' | 'red' | 'dark' | 'darkBlue';
    fullWidth?: boolean;
};

// =================================
//  COMPONENT
// =================================
export default function SteamButton({
    children,
    variant = 'yellow',
    fullWidth = false,
    className = '',
    ...props
}: SteamButtonProps) {
    // =================================
    //  CONSTS
    // =================================
    // -------------- Base classes --------------
    const baseClasses =
        'cursor-pointer rounded-md border-4 border-black px-4 py-2 font-sans text-lg font-bold shadow-md transition-transform duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-lg active:translate-x-1 active:translate-y-1 active:shadow-sm disabled:cursor-not-allowed disabled:opacity-60';

    // -------------- Width classes --------------
    const widthClasses = fullWidth ? 'w-full' : '';

    // -------------- Variant classes --------------
    const variantClasses = {
        yellow: 'bg-[#fbca1f] text-black active:bg-[#967712]',
        blue: 'bg-blue-600 text-white active:bg-blue-800',
        red: 'bg-red-500 text-white active:bg-red-700',
        dark: 'bg-gray-800 text-white active:bg-gray-950',
        darkBlue: 'bg-[#1A254A] text-white active:bg-[#10172d]',
    };

    // =================================
    //  RENDER
    // =================================
    return (
        <button
            className={`${baseClasses} ${widthClasses} ${variantClasses[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
