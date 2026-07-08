// =================================
//  IMPORTS
// =================================
import LoadingBouncingDots from './../images/LoadingBouncingDots.svg';
// =================================
//  COMPONENT
// =================================
export default function GameIndexLoadingState() {
    // =================================
    //  RENDER
    // =================================
    return (
        <>
            <div className="flex min-h-screen w-full flex-col items-center justify-center">
                <img
                    src={LoadingBouncingDots}
                    className="h-15 w-15 self-center"
                />
                <p className="self-center text-white">Looking for Games ...</p>
            </div>
        </>
    );
}
