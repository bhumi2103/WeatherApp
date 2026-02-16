import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
     let [city, setCity] = useState("");
const API_URL= "https://api.openweathermap.org/data/2.5/weather";
const API_KEY="1049e62840053b2dd66edc4099ba31f4";

let getWeatherInfo= async()  => {
    let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse=await response.json();
    
    if(!response.ok){
        alert("city not found")
        return null;
    }

    let result={
        city:city,
        temp: jsonResponse.main.temp,
        humidity: jsonResponse.main.humidity,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        feelsLike: jsonResponse.main.feels_like,
        weather:jsonResponse.weather[0].description,
    }
    return result;
}
   

    let handleChange = (event) => {
        setCity(event.target.value);
    };

    let handleSubmit = async(event) => {
        event.preventDefault();
        if(!city) return;
       
        let newinfo=await getWeatherInfo();
        if(newinfo){
            updateInfo(newinfo);
        }
         setCity("");
    }

    return (
    <div className='SearchBox'>
        <h3>Search for the weather</h3>
            <form onSubmit={handleSubmit}>
         <TextField id="city" label="City Name" variant="outlined" value={city} onChange={handleChange}/>
         <br></br>
          <br></br>
          <Button variant="contained" type="submit">
        Search
      </Button>
        </form>
    </div>
    )
}
