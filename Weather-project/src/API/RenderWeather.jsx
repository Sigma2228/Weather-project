import React, { useContext } from "react";
import { WeatherContext } from "../Context/WeatherContext";

const RenderWeather = () => {
    const { cities } = useContext(WeatherContext);
 return (
    
    <>
    <ul>
        {cities.map(city => (
            <li key={city.id}>{city.name}, {city.main.temp}, {city.sys.country}</li>
        ))}
    </ul>
    </>
 )
}
export default RenderWeather