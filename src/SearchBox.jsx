import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let [cityName,setCityName] = useState("")

    //API work
    let API_Key = "eb46793c42df5e01a73afc66fe229e99";
    let API_URL = "https://api.openweathermap.org/data/2.5/weather";

    let checkWeather =async()=>{
        let response = await fetch(`${API_URL}?q=${cityName}&appid=${API_Key}&units=metric`);
        let responseJson =await response.json();
        console.log(responseJson)
        let result = {
            city: cityName,
            temp: responseJson.main.temp,
            tempmin: responseJson.main.temp_min,
            tempMax: responseJson.main.temp_max,
            humidity: responseJson.main.humidity,
            feelsLike: responseJson.main.feels_like,
            weather: responseJson.weather[0].description,
        }
        console.log(result)
        return result;
    }



    let handleCityName= (event)=>{
        setCityName(event.target.value);
    }
    let handleSubmit= async (event)=>{
        event.preventDefault();
        console.log(cityName);
        let info = await checkWeather();
        updateInfo(info);
        setCityName("");
    }

    return(
        <div className='SearchBox'>
            <h3>Search For The Weather</h3>
            <form onSubmit={handleSubmit}>
            
            <br />
            <TextField id="outlined-basic" label="City name" variant="outlined" required value={cityName} onChange={handleCityName}/>
            <br /><br />
            <Button variant="contained" type='submit'>Search</Button>
            <br /><br /><br /><br />
            </form>
            
        </div>
        
    )
}