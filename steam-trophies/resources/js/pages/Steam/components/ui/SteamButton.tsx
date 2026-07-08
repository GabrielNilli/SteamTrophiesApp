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
    variant?:
        | 'primary'
        | 'secondary'
        | 'success'
        | 'danger'
        | 'filter'
        | 'utility'
        | 'yellow'
        | 'blue'
        | 'red'
        | 'dark'
        | 'darkBlue';
    fullWidth?: boolean;
};

// =================================
//  COMPONENT
// =================================
export default function SteamButton({
    children,
    variant = 'primary',
    fullWidth = false,
    className = '',
    ...props
}: SteamButtonProps) {
    // =================================
    //  CONSTS
    // =================================
    // -------------- Base classes --------------
    const baseClasses =
        'cursor-pointer rounded-md border border-black/50 px-4 py-2 font-sans text-lg font-bold shadow-md transition-transform duration-100 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-lg active:translate-x-1 active:translate-y-1 active:shadow-sm disabled:cursor-not-allowed disabled:opacity-60';

    // -------------- Width classes --------------
    const widthClasses = fullWidth ? 'w-full' : '';

    // -------------- Variant classes --------------
    const variantClasses = {
        primary:
            'bg-gradient-to-r from-[#06bfff] to-[#2d73ff] text-white hover:from-[#33ccff] hover:to-[#3d83ff] active:from-[#0b5ed7] active:to-[#1b4fbf]',
        secondary:
            'bg-gradient-to-r from-[#3b5368] to-[#2a475e] text-[#c7d5e0] hover:from-[#4f6b82] hover:to-[#35566f] active:from-[#1b2838] active:to-[#16202d]',
        success:
            'bg-gradient-to-r from-[#8bc53f] to-[#5c7e10] text-white hover:from-[#a4d95a] hover:to-[#75a313] active:from-[#5c7e10] active:to-[#465f0c]',
        danger:
            'bg-gradient-to-r from-[#c94c4c] to-[#8f2f2f] text-white hover:from-[#d85d5d] hover:to-[#a13a3a] active:from-[#8f2f2f] active:to-[#6f2424]',
        filter:
            'bg-gradient-to-r from-[#2a475e] to-[#1b2838] text-[#c7d5e0] hover:from-[#3b5368] hover:to-[#2a475e] active:from-[#16202d] active:to-[#0e151f]',
        utility:
            'bg-gradient-to-r from-[#66c0f4] to-[#417a9b] text-[#102030] hover:from-[#7bd0ff] hover:to-[#4c8fb6] active:from-[#417a9b] active:to-[#2a5f7a]',
        yellow:
            'bg-gradient-to-r from-[#8bc53f] to-[#5c7e10] text-white hover:from-[#a4d95a] hover:to-[#75a313] active:from-[#5c7e10] active:to-[#465f0c]',
        blue: 'bg-gradient-to-r from-[#06bfff] to-[#2d73ff] text-white hover:from-[#33ccff] hover:to-[#3d83ff] active:from-[#0b5ed7] active:to-[#1b4fbf]',
        red: 'bg-gradient-to-r from-[#c94c4c] to-[#8f2f2f] text-white hover:from-[#d85d5d] hover:to-[#a13a3a] active:from-[#8f2f2f] active:to-[#6f2424]',
        dark: 'bg-gradient-to-r from-[#3b5368] to-[#2a475e] text-[#c7d5e0] hover:from-[#4f6b82] hover:to-[#35566f] active:from-[#1b2838] active:to-[#16202d]',
        darkBlue:
            'bg-gradient-to-r from-[#2a475e] to-[#1b2838] text-[#c7d5e0] hover:from-[#3b5368] hover:to-[#2a475e] active:from-[#16202d] active:to-[#0e151f]',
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
