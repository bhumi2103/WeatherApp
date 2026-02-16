import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";
export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo]=useState({
        city:"Delhi",
        feels_like:24.84,
        humidity: 47,
        temp: 25.01,
        tempMax: 25.01,
        tempMin: 25.01,
        weather: "haze",  
      });

      let updateInfo=(newinfo)=>{
        setWeatherInfo(newinfo);
      }

    return(
        <div style={{textAlign: 'center'}}>
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}