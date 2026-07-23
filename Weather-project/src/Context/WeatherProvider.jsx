import React, { useState, useEffect } from "react"
import { WeatherContext } from "./WeatherContext"
import { fetchCity } from "../API/API"

 

const WeatherProvider = ({ children }) => {
    const [cities, setCities] = useState(() => {
        const savedCities = localStorage.getItem("cities");
        return savedCities ? JSON.parse(savedCities) : [];
    });
    const getCity = async (query) => {
        try {
            const city = await fetchCity(query);
            setCities(prev => [...prev, city]);

        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        localStorage.setItem("cities", JSON.stringify(cities));
    }, [cities]);
    
    const removeCity = (id) => {
  setCities(prev => prev.filter(city => city.id !== id));
};
    return (
        <>
           

<WeatherContext.Provider
  value={{ cities, getCity, removeCity }}
>
                {children}
            </WeatherContext.Provider>
        </>
    )
}
export default WeatherProvider