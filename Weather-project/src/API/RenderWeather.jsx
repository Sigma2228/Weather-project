import React, { useContext } from "react";
import './renderweather.css'
import { WeatherContext } from "../Context/WeatherContext";

const RenderWeather = () => {
    const { cities } = useContext(WeatherContext);
 return (
    
    <>
    <ul style={{listStyle: 'none'}}>
        <div className="card-wrap">
        {cities.map(city => (
            <li key={city.id}><div className="card">
                <h5 className="card-time">14:00</h5>
                <h5 className="card-city">{city.name}</h5>
                <h5 className="card-country">{city.sys.country}</h5>
                
                <h5 className="card-weather">{city.weather.main}</h5>
                <h5 className="card-temperature">{city.main.temp}°C</h5>
                </div></li>
        ))}
        </div>
    </ul>
    </>
 )
}
export default RenderWeather