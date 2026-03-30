import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
export default function WeatherInfo(){
    let [weatherInfo,setWeatherInfo]=useState({});

    let UpdateInfo=(info)=>{
        setWeatherInfo(info);
    }
    return(
        <div >
            <h1 style={{textAlign: "center"}}>Weather app</h1>
            <SearchBox updateInfo={UpdateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
    
}