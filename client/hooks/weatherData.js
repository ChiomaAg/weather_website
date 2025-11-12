import { useState, useEffect } from "react";
import axios from "axios";

export function useWeatherData(defaultCity = "Lagos") {
    const [weather, setWeather] = useState({});
    const [city, setCity] = useState("");
    const [loading, setLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());
    const timezone = weather.timezone;

    const formatTime = (date) =>
        date.toLocaleTimeString([], { timeZone: timezone, hour: "2-digit", minute: "2-digit" });

    const formatDate = (date) =>
        date.toLocaleDateString("en-US", {
            timeZone: timezone,
            weekday: "long",
            month: "long",
            day: "numeric",
        });

    const formattedTime = formatTime(currentTime);
    const formattedDate = formatDate(currentTime);
    const hour = currentTime.getHours();


    const fetchAPI = async (targetCity) => {
        try {
            setLoading(true);
            const response = await axios.get(`http://localhost:8000/api?city=${targetCity}`);
            setWeather(response.data);
        } catch (error) {
            console.error("Error fetching weather:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAPI(defaultCity);
    }, [defaultCity]);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!city) return;
        await fetchAPI(city);
        setCity("");
    };

    // Compute useful derived data
    let icon = ""
    let todayTemp = [];
    let tomTemp = [];
    let totalTemp = [];
    let currentTemp = null, lowTemp = null, highTemp = null, location = null, humidity = null, uv = null;
    let sunrise = null, sunset = null, feels = null, rain = null, rise = null, set = null, condition = null;

    if (weather && weather.days) {
        for (let i = 0; i < weather.days[0].hours.length; i++) {
            todayTemp.push({ time: i, temp: weather.days[0].hours[i].temp, icon: weather.days[0].hours[i].icon});
        }
        for (let i = 0; i < weather.days[1].hours.length; i++) {
            tomTemp.push({ time: i, temp: weather.days[1].hours[i].temp, icon: weather.days[1].hours[i].icon});
        }

        totalTemp = todayTemp.concat(tomTemp);
        location = weather.address;
        currentTemp = weather.days[0].hours[hour].temp;
        lowTemp = weather.days[0].tempmin;
        highTemp = weather.days[0].tempmax;
        icon = weather.days[0].hours[hour].icon;
        humidity = weather.days[0].hours[hour].humidity;
        uv = weather.days[0].hours[hour].uvindex;
        rise = weather.days[0].sunrise;
        set = weather.days[0].sunset;
        feels = weather.days[0].hours[hour].feelslike;
        rain = weather.days[0].hours[hour].precip;
        const [hs, ms, ss] = set.split(":");
        sunset = `${hs}:${ms} PM`
        const [hr, mr, sr] = rise.split(":");
        sunrise = `${hr}:${mr} AM`;
        condition = weather.days[0].hours[hour].conditions;

    }

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return {
        weather,
        city,
        setCity,
        handleSearch,
        totalTemp,
        currentTemp,
        lowTemp,
        highTemp,
        location,
        hour,
        currentTime,
        formattedTime,
        formattedDate,
        loading,
        icon,
        humidity,
        uv,
        sunrise,
        sunset,
        feels,
        rain,
        condition,
    };
}
