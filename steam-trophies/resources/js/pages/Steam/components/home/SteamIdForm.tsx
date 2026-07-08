// =================================
//           STEAM ID FORM
//  -------------------------------
//  Form to submit the Steam ID.
//  Validates input and shakes on error.
// =================================

// =================================
//  IMPORTS
// =================================
import { useForm } from '@inertiajs/react';
import { ChangeEvent, FormEvent, useState } from 'react';
import SteamButton from '../ui/SteamButton';
import TooltipSteamFormSVG from './../images/TooltipSteamFormSVG.svg';

// =================================
//  ANIMATIONS
// =================================
const shakeKeyframes = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    .shake-button { animation: shake 0.5s ease-in-out; }
`;

// =================================
//  TYPES
// =================================
type SteamIdFormData = {
    steam_id: string;
};

// =================================
//  COMPONENT
// =================================
export default function SteamIdForm() {
    // =================================
    //  FORM
    // =================================
    const { data, setData, post, processing, errors, clearErrors } =
        useForm<SteamIdFormData>({
            steam_id: '',
        });

    // =================================
    //  STATES
    // =================================
    const [localError, setLocalError] = useState(false);
    const [shake, setShake] = useState(false);
    const [isTooltipVisible, setIsTooltipVisible] = useState(false);

    const hasError = localError || Boolean(errors.steam_id);
    const tooltipVisibilityClasses = isTooltipVisible
        ? 'visible opacity-100'
        : 'invisible opacity-0';

    // =================================
    //  HANDLE FUNCTIONS
    // =================================
    function startShake() {
        setShake(true);
        setTimeout(() => setShake(false), 500);
    }

    function handleIdChange(event: ChangeEvent<HTMLInputElement>) {
        const value = event.target.value.replace(/\D/g, '').slice(0, 17);

        setData('steam_id', value);

        if (localError) {
            setLocalError(false);
        }

        if (errors.steam_id) {
            clearErrors('steam_id');
        }
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const isValidSteamId = /^[0-9]{17}$/.test(data.steam_id);

        if (!isValidSteamId) {
            setLocalError(true);
            startShake();

            return;
        }

        post('/app/games/steam-id', {
            preserveScroll: true,
            onError: () => {
                setLocalError(true);
                startShake();
            },
        });
    }

    // =================================
    //  RENDER
    // =================================
    return (
        <>
            <style>{shakeKeyframes}</style>
            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                <div className="flex flex-col">
                    <div className="group relative mb-1 inline-block self-end">
                        <button
                            type="button"
                            aria-label="Show Steam ID help"
                            aria-expanded={isTooltipVisible}
                            onClick={() =>
                                setIsTooltipVisible((isVisible) => !isVisible)
                            }
                        >
                            <img
                                src={TooltipSteamFormSVG}
                                alt=""
                                className="h-5 w-5 cursor-help"
                            />
                        </button>
                        <div
                            className={`pointer-events-none absolute right-0 bottom-full z-50 mb-2 w-[min(18rem,calc(100vw-2rem))] rounded-lg bg-gray-800 p-3 text-xs text-white shadow-lg transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${tooltipVisibilityClasses}`}
                        >
                            <p className="mb-2 font-semibold text-gray-100">
                                Where to find your Steam ID
                            </p>
                            <p className="mb-3 leading-relaxed text-gray-300">
                                Open your Steam profile and look at the URL in
                                your browser:
                            </p>
                            <code className="block rounded bg-gray-700 px-2 py-1.5 break-all text-green-400">
                                steamcommunity.com/profiles/
                                <span className="text-yellow-300">YOUR_ID</span>
                                /
                            </code>
                            <br />
                            <p className="mb-2 font-semibold text-gray-100">
                                Remember to set your profile to <u>public</u> in
                                the settings!
                            </p>
                            <div className="absolute top-full right-2 border-4 border-transparent border-t-gray-800" />
                        </div>
                    </div>
                    <input
                        type="text"
                        placeholder="SteamID64"
                        className={`w-full rounded-xl bg-gray-900 px-4 py-3 text-white outline-none ${
                            hasError ? 'ring-2 ring-red-500' : ''
                        }`}
                        value={data.steam_id}
                        onChange={handleIdChange}
                    />
                    {hasError && (
                        <p className="mt-2 text-sm text-red-400">
                            {errors.steam_id ??
                                'Inserisci uno SteamID64 valido.'}
                        </p>
                    )}
                </div>

                <SteamButton
                    type="submit"
                    fullWidth
                    variant={hasError ? 'danger' : 'primary'}
                    disabled={processing}
                    className={shake ? 'shake-button' : ''}
                >
                    {processing
                        ? 'Verifica in corso...'
                        : hasError
                          ? 'Inserisci un ID valido'
                          : 'Go to your library'}
                </SteamButton>
            </form>
        </>
    );
}
