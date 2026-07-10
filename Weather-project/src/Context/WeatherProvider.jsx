import React, { useState } from "react"
import { WeatherContext } from "./WeatherContext"
import { fetchCity } from "../API/API"

const WeatherProvider = ({children}) => {
    const [cities, setCities] = useState([])
    const getCity =  async (query) => {
    try {
        const city = await fetchCity(query);
        setCities(prev => [...prev, city]);
        
    } catch (error) {
        console.error(error);
    }
    }
    return (
        <>
            <WeatherContext.Provider value={{cities, getCity}}>
             {children}
            </WeatherContext.Provider>
        </>
    )
} 
export default WeatherProvider