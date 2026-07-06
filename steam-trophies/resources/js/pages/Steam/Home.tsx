// =================================
//            HOME PAGE
//  -------------------------------
//  First page.
//  Asks for SteamId to continue.
//  Saves it in session.
// =================================

// =================================
//  IMPORTS
// =================================
import HomeHeader from './components/home/HomeHeader';
import SteamIdForm from './components/home/SteamIdForm';

// =================================
//  COMPONENT
// =================================
export default function Home() {
    // =================================
    //  RENDER
    // =================================
    return (
        <main className="min-h-screen bg-gray-950 px-4 py-6 text-white">
            <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center">
                <HomeHeader />
                <SteamIdForm />
            </div>
        </main>
    );
}

// 76561198851230618
