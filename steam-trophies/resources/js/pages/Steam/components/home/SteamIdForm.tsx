// =================================
//           STEAM ID FORM
//  -------------------------------
//  Form to submit the Steam ID.
//  Validates input and shakes on error.
// =================================

// =================================
//  IMPORTS
// =================================
import { useState, ChangeEvent, FormEvent } from 'react';

// =================================
//  CONSTANTS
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
//  COMPONENT
// =================================
export default function SteamIdForm() {
    // =================================
    //  CONSTS
    // =================================
    // -------------- ID --------------
    const [id, setId] = useState('');
    // -------------- Error --------------
    const [error, setError] = useState(false);
    // -------------- Shake --------------
    const [shake, setShake] = useState(false);

    // =================================
    //  HANDLE FUNCTIONS
    // =================================
    function handleIdChange(event: ChangeEvent<HTMLInputElement>) {
        setId(event.target.value);

        if (error) {
            setError(false);
        }
    }

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        if (!id) {
            setError(true);
            setShake(true);
            setTimeout(() => setShake(false), 500);
        } else {
            console.log(id);
        }
    }

    // =================================
    //  RENDER
    // =================================
    return (
        <>
            <style>{shakeKeyframes}</style>
            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="SteamID64"
                    className="w-full rounded-xl bg-gray-900 px-4 py-3 text-white outline-none"
                    onChange={handleIdChange}
                />
                <button
                    type="submit"
                    className={`w-full rounded-xl px-4 py-3 font-semibold transition-all duration-200 hover:scale-[1.02] hover:opacity-80 ${error ? 'bg-red-500' : 'bg-blue-600'} ${shake ? 'shake-button' : ''}`}
                >
                    {error ? 'Inserisci un Id valido' : 'Go to your library'}
                </button>
            </form>
        </>
    );
}
