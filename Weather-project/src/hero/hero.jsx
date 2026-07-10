import React, { useContext, useState } from "react";
import "./hero.css"
import { WeatherContext } from "../Context/WeatherContext";
import RenderWeather from "../API/RenderWeather";

const Hero = () => {
    const [query, setQuery] = useState('')
    const {getCity} = useContext(WeatherContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        getCity(query)
    }


    return (
        <>
            <h1>Weather dashboard</h1>
            <p>Create your personal list of
                favorite cities and always be aware
                of the weather.</p>
            <h5>October 2023</h5>
            <h5>Friday 13</h5>

            <form action="" onSubmit={handleSubmit}>
                <input
                    value={query}
                    type="text"
                    onChange={e => setQuery(e.target.value)}
                />
                <button type="submit" onClick={RenderWeather}>Search</button>
            </form>
        </>
    )
}
export default Hero