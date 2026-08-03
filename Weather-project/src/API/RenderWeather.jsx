import React, { useContext, useState } from "react";
import sun from '../img/sun-icon.png'
import cloud from '../img/cloud.png'
import rain from '../img/heavy-rain.png'
import './renderweather.css'
import { WeatherContext } from "../Context/WeatherContext";
import SeeMore from "./See-More";

const strokeToIcon = (weather) => {
    switch (weather) {
        case "Clear":
            return <img className="icon" src={sun} alt="" />;
        case "Rain":
            return <img className="icon" src={rain} alt="" />;
        case "Clouds":
            return <img className="icon" src={cloud} alt="" />
    }
}



const RenderWeather = () => {
    const { cities, removeCity, updateCard } = useContext(WeatherContext);
      const [selectedCity, setSelectedCity] = useState(null);
    return (
 
        <>
        <div className="container">
            <ul style={{ listStyle: 'none' }}>
                <div className="card-wrap">
                    {cities.map(city => (
                        <li key={city.id}><div className="card">
                            <div className="country-city">
                                <h5 className="card-city">{city.name}</h5>
                                <h5 className="card-country">{city.sys.country}</h5>
                            </div>
                            <h5 className="card-time">{city.date}</h5>
                            {strokeToIcon(city.weather[0].main)}




                            <h5 className="card-temperature">{Math.round(city.main.temp)}°C</h5>
                            <div className="buttons">
                                <button className="delete-button" onClick={() => removeCity(city.id)}></button>
                                <button className="update-button" onClick={() => updateCard(city.id, city.name)}></button>
                                <button
                                    className="see-more"
                                    onClick={() => setSelectedCity(city)}
                                >
                                    SEE MORE
                                </button>
                            </div>
                        </div></li>
                    ))}
                </div>
            </ul>
            </div>
            {selectedCity && (
                <SeeMore city={selectedCity} />
            )}
        </>
    )
}
export default RenderWeather