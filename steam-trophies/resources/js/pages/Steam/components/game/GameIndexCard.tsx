// =================================
//  IMPORTS
// =================================

// =================================
//  COMPONENT
// =================================
export default function GameIndexCard({
    appid,
    name,
    playtime_hours,
    img_icon_url,
}) {
    // =================================
    //  RENDER
    // =================================
    return (
        <>
            <div className="flex flex-col items-center">
                <img
                    src={`https://media.steampowered.com/steamcommunity/public/images/apps/${appid}/${img_icon_url}.jpg`}
                />
                <text>{name}</text>
                <text>Hours total played: {playtime_hours}</text>
            </div>
        </>
    );
}
