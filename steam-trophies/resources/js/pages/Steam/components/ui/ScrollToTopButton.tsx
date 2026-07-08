// =================================
//       SCROLL TO TOP BUTTON
//  -------------------------------
//  Reusable scroll to top button
//  for Steam pages.
// =================================

// =================================
//  IMPORTS
// =================================
import { useState, useEffect } from 'react';
import ArrowPointingUp from './../images/ArrowPointingUp.svg';
import SteamButton from './SteamButton';

// =================================
//  COMPONENT
// =================================
export default function ScrollToTopButton() {
    // =================================
    //  CONSTS
    // =================================
    const [buttonVisibility, setButtonVisibility] = useState('invisible');

    const handleVisibility = () => {
        setButtonVisibility(
            window.pageYOffset > 1000 ? 'visible' : 'invisible',
        );
    };

    const handleClick = () => {
        window.scrollTo({ top: 0 });
    };

    // =================================
    //  EFFECTS
    // =================================
    useEffect(() => {
        window.addEventListener('scroll', handleVisibility);

        return () => {
            window.removeEventListener('scroll', handleVisibility);
        };
    }, []);

    // =================================
    //  RENDER
    // =================================
    return (
        <>
            <div
                className={`fixed right-4 bottom-4 rounded-full p-3 ${buttonVisibility}`}
            >
                <SteamButton variant="utility" onClick={handleClick}>
                    <img src={ArrowPointingUp} className="h-8 w-8" />
                </SteamButton>
            </div>
        </>
    );
}
