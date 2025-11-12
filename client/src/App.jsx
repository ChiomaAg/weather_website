
import Display from '../components/display'
import './index.css';
import DaySummary from '../components/daySummary';
import { useWeatherData } from "/hooks/weatherData.js";

function App() {

  const {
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

  } = useWeatherData("Edmonton");

  return (
    <div className=''>

      <div className='flex justify-center'>
        <div className='border rounded-xl flex justify-center mt-[30px] p-1  w-[220px] bg-amber-100 '>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="location"
              className='p-1 pl-2 bg-amber-100 font-roboto focus:outline-none focus:ring-0'
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <button type="submit" className="search-button">🔍</button>
          </form>
        </div>
      </div>

      

      <div className=' mt-[50px] ml-[30px] mr-[30px] flex flex-row justify-between'>
        <DaySummary
        weather={weather}
        location={location}
        city={city}
        setCity={setCity}
        currentTemp={currentTemp}
        lowTemp={lowTemp}
        highTemp={highTemp}
        hour={hour}
        loading={loading}
        formattedTime={formattedTime}
        formattedDate={formattedDate}
        icon={icon}
        humidity={humidity}
        uv={uv}
        sunrise={sunrise}
        sunset={sunset}
        feels={feels}
        rain={rain}
        condition={condition}
      />

      <Display
        weather={weather}
        location={location}
        city={city}
        setCity={setCity}
        totalTemp={totalTemp}
        currentTemp={currentTemp}
        lowTemp={lowTemp}
        highTemp={highTemp}
        hour={hour}
        handleSearch={handleSearch}
        loading={loading}
        icon={icon}
      />
      </div>

      
    </div>
  );
}

export default App
