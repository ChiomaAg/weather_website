import React from "react";

import DaySummary from "./daySummary";
import rp from "../src/assets/heavy-rain.png"



function Display({ city,
    setCity,
    handleSearch,
    totalTemp,
    currentTemp,
    lowTemp,
    highTemp,
    location,
    hour,
    loading,
    icon,
}) {



    if (loading) return <p>Loading...</p>;



    return (
        <div>


            <div className="w-[900px] bg-[#e29ec8] p-[20px] rounded-xl font-roboto">
                <p className="text-[25px] mb-[30px] ">Hourly Forecast</p>
                <div className="flex flex-col overflow-x-auto scrollbar-hide">
                    
                    <div className="flex flex-row gap-x-2 ">
                        {totalTemp.slice(hour, hour + 12).map((entry, i) => (
                            <div key={i} className="temp-container">
                                <p>{entry.time}:00</p>
                                <img src={`/icons/${entry.icon}.png`} alt="icon" />
                                <p>{entry.temp}°C</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Display;
