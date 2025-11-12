import { useWeatherData } from "/hooks/weatherData.js";
import sun from "../src/assets/sun.png";
import htemp from "../src/assets/fever.png";
import ltemp from "../src/assets/low-temperature.png"
import humid_pic from "../src/assets/humidity.png"
import sr from "../src/assets/sunrise.png";
import ss from "../src/assets/sunset.png";
import fl from "../src/assets/thermometer.png";
import rp from "../src/assets/heavy-rain.png"

function DaySummary({ city,
    setCity,
    handleSearch,
    totalTemp,
    currentTemp,
    lowTemp,
    highTemp,
    location,
    hour,
    formattedTime,
    formattedDate,
    icon,
    loading,
    humidity,
    uv,
    sunrise,
    sunset,
    feels,
    rain,
    condition,

}) {

    const imageFile = `/icons/${icon}.png`


    return (
        <div className="w-[400px]   p-[15px] bg-[#e29ec8] rounded-xl">
            <div className=" font-roboto flex flex-row justify-between mb-[10px]">
                <div className="">
                    <h2 className="text-[25px] font-bold ">{location && location[0].toUpperCase() + location.slice(1)}</h2>
                    <p className=" text-[20px] font-semibold">{currentTemp}°C</p>
                    <p className="font-thin">{formattedDate}</p>
                    <p className="font-thin">{formattedTime}</p>
                </div>
                <div className="flex flex-col justify-center">
                    <img src={imageFile} alt={icon} className="w-[80px] h-[80px]" />
                    <strong><p>{condition}</p></strong>
                </div>
            </div>

            <div className="flex flex-row justify-between pl-[15px] pr-[15px] mt-[25px] text-[15px]">
                <div>
                    <div className="flex flex-row">
                        <img className="w-[20px] h-[20px]" src={fl}/>
                        <p>Feels like: {feels}°C</p>
                    </div>
                    <div className="flex flex-row">
                        <img className="w-[20px] h-[20px]" src={sun}/>
                        <p>UV Index: {uv}</p>
                    </div>
                    <div className="flex flex-row">
                        <img className="w-[20px] h-[20px]" src={rp}/>
                        <p>Chance of Rain: {rain}%</p>
                    </div>
                    <div className="flex flex-row">
                        <img className="w-[20px] h-[20px]" src={humid_pic}/>
                        <p>Humidity: {humidity}%</p>
                    </div>
                </div>
                <div>
                    <div className="flex flex-row">
                        <img className="w-[20px] h-[20px]" src={sr}/>
                        <p>Sunrise: {sunrise}</p>
                    </div>
                    <div className="flex flex-row">
                        <img className="w-[20px] h-[20px]" src={ss}/>
                        <p>Sunset: {sunset}</p>
                    </div>
                    <div className="flex flex-row">
                        <img className="w-[20px] h-[20px]" src={htemp}/>
                        <p>High: {highTemp}°C</p>
                    </div>
                    <div className="flex flex-row">
                        <img className="w-[20px] h-[20px]" src={ltemp}/>
                        <p>Low: {lowTemp}°C</p>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default DaySummary;