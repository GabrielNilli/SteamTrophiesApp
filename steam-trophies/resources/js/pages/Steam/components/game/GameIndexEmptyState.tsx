// =================================
//  IMPORTS
// =================================
import { router } from '@inertiajs/react';
import SteamButton from '../ui/SteamButton';
import EmptyStateSVG from './../images/EmptyStateSVG.svg';

// =================================
//  COMPONENT
// =================================
export default function GameIndexEmptyState() {
    // =================================
    //  RENDER
    // =================================
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center">
            <img
                src={EmptyStateSVG}
                alt="Empty state"
                className="h-50 w-50 self-center"
            />

            <p className="self-center text-center text-xl text-white">
                OOPS
                <br />
                We couldn't find any games
            </p>

            <SteamButton
                variant="secondary"
                type="button"
                className="mt-2"
                onClick={() => router.visit('/app/games/home')}
            >
                Go back
            </SteamButton>
        </div>
    );
}
