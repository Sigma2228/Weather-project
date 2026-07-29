import React from "react";
import axios from 'axios'
const API = 'd35a11db8e4293e9d252fad41e180694'

export const fetchCity = async (query, page) => {
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API}&units=metric&lang=uk`)
    return response.data
}
export const fetchForecast = async (query) => {
    const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${query}&appid=${API}&units=metric`
    );

    return response.data;
}