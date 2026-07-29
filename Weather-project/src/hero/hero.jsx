import React, { useContext, useState } from "react";
import "./hero.css"
import { WeatherContext } from "../Context/WeatherContext";
import RenderWeather from "../API/RenderWeather";

const Hero = () => {
    const [query, setQuery] = useState('')
    const {getCity, cities} = useContext(WeatherContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        const result = cities.some(city =>
  city.name.toLowerCase() === query.toLowerCase()
);

if(result) {
    console.log("місто вже є")
    return
}

else {
    getCity(query)
}
    }
    


    return (
        <>
        <section className="hero">
            <div className="container">
            <h1 className="hero-title">Weather dashboard</h1>
            
                <div className="year-desc-day-wrap">
                    <p className="hero-desc">Create your personal list of
                favorite cities and always be aware
                of the weather.</p>
                <div className="line"></div>
                <div className="year-day-wrap">
            <h5 className="hero-year">October 2023</h5>
            
            <h5 className="hero-day">Friday 13</h5>
            </div>
            </div>

            <form action="" onSubmit={handleSubmit}>
                <div className="button-wrap">
                <input
                className="hero-input"
                placeholder="Search location..."
                    value={query}
                    type="text"
                    onChange={e => setQuery(e.target.value)}
                />
                <button className="hero-button" type="submit"></button>
                </div>
            </form>
            </div>
            </section>
        </>
    )
}
export default Hero